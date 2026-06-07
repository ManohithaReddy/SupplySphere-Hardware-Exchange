package com.techsupply.hub.service.impl;

import com.techsupply.hub.dto.OrderResponse;
import com.techsupply.hub.entity.*;
import com.techsupply.hub.exception.ResourceNotFoundException;
import com.techsupply.hub.repository.OrderRepository;
import com.techsupply.hub.repository.QuotationRepository;
import com.techsupply.hub.repository.RfqRepository;
import com.techsupply.hub.service.NotificationService;
import com.techsupply.hub.service.OrderService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final QuotationRepository quotationRepository;
    private final RfqRepository rfqRepository;
    private final NotificationService notificationService;

    public OrderServiceImpl(
            OrderRepository orderRepository,
            QuotationRepository quotationRepository,
            RfqRepository rfqRepository,
            NotificationService notificationService
    ) {
        this.orderRepository = orderRepository;
        this.quotationRepository = quotationRepository;
        this.rfqRepository = rfqRepository;
        this.notificationService = notificationService;
    }

    @Override
    @Transactional
    public OrderResponse createOrderFromQuotation(Long quotationId, User buyer) {
        Quotation quotation = quotationRepository.findById(quotationId)
                .orElseThrow(() -> new ResourceNotFoundException("Quotation not found with id: " + quotationId));

        Rfq rfq = quotation.getRfq();

        // Enforce ownership: Only the buyer who created the RFQ can place the order
        if (!rfq.getBuyer().getId().equals(buyer.getId())) {
            throw new AccessDeniedException("Only the buyer who created the RFQ can place the order");
        }

        if (rfq.getStatus() == RfqStatus.CLOSED) {
            throw new IllegalStateException("An order has already been placed/closed for this RFQ");
        }

        if (quotation.getStatus() == QuotationStatus.REJECTED) {
            throw new IllegalStateException("Cannot place an order from a rejected quotation");
        }

        // 1. Accept this quotation
        quotation.setStatus(QuotationStatus.ACCEPTED);
        quotationRepository.save(quotation);

        // 2. Reject all other pending quotations for this RFQ
        List<Quotation> otherQuotations = quotationRepository.findByRfqId(rfq.getId());
        for (Quotation other : otherQuotations) {
            if (!other.getId().equals(quotation.getId()) && other.getStatus() == QuotationStatus.PENDING) {
                other.setStatus(QuotationStatus.REJECTED);
                quotationRepository.save(other);
            }
        }

        // 3. Close the RFQ
        rfq.setStatus(RfqStatus.CLOSED);
        rfqRepository.save(rfq);

        // 4. Calculate total amount = quoted price * total RFQ item quantities
        int totalQuantity = rfq.getItems() != null
                ? rfq.getItems().stream().mapToInt(item -> item.getQuantity()).sum()
                : 1;
        BigDecimal totalAmount = quotation.getQuotedPrice().multiply(BigDecimal.valueOf(totalQuantity));

        // 5. Build and save the Order
        Order order = Order.builder()
                .buyer(buyer)
                .supplier(quotation.getSupplier())
                .quotation(quotation)
                .totalAmount(totalAmount)
                .orderDate(LocalDateTime.now())
                .status(OrderStatus.PENDING)
                .build();

        Order savedOrder = orderRepository.save(order);

        // Notify Supplier
        notificationService.createNotification(
                savedOrder.getSupplier(),
                "Order Placed",
                "A new order #" + savedOrder.getId() + " has been placed by " + buyer.getName() + " for a total of " + savedOrder.getTotalAmount() + "."
        );

        return mapToResponse(savedOrder);
    }

    @Override
    @Transactional
    public OrderResponse updateOrderStatus(Long orderId, OrderStatus status, User user) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        // Enforce role-based state transitions
        if (user.getRole() == Role.ADMIN) {
            // Admin can override any status
            order.setStatus(status);
        } else if (user.getRole() == Role.SUPPLIER && order.getSupplier().getId().equals(user.getId())) {
            // Suppliers can update order stages (Confirm, Pack, Ship, Deliver)
            if (status == OrderStatus.CANCELLED) {
                // Supplier can cancel only if it's pending
                if (order.getStatus() != OrderStatus.PENDING) {
                    throw new IllegalStateException("Cannot cancel order after it has been confirmed");
                }
            }
            order.setStatus(status);
        } else if (user.getRole() == Role.BUYER && order.getBuyer().getId().equals(user.getId())) {
            // Buyers can only cancel orders and only if they are still PENDING
            if (status == OrderStatus.CANCELLED) {
                if (order.getStatus() != OrderStatus.PENDING) {
                    throw new IllegalStateException("Orders can only be cancelled while PENDING");
                }
                order.setStatus(status);
            } else {
                throw new AccessDeniedException("Buyers are only authorized to cancel orders");
            }
        } else {
            throw new AccessDeniedException("You are not authorized to update this order's status");
        }

        Order updatedOrder = orderRepository.save(order);

        // Notify Buyer if delivered
        if (updatedOrder.getStatus() == OrderStatus.DELIVERED) {
            notificationService.createNotification(
                    updatedOrder.getBuyer(),
                    "Order Delivered",
                    "Your order #" + updatedOrder.getId() + " has been delivered successfully."
            );
        }

        return mapToResponse(updatedOrder);
    }

    @Override
    public List<OrderResponse> getOrderHistory(User user) {
        List<Order> orders;

        if (user.getRole() == Role.ADMIN) {
            orders = orderRepository.findAllByOrderByOrderDateDesc();
        } else if (user.getRole() == Role.SUPPLIER) {
            orders = orderRepository.findBySupplierIdOrderByOrderDateDesc(user.getId());
        } else { // BUYER
            orders = orderRepository.findByBuyerIdOrderByOrderDateDesc(user.getId());
        }

        return orders.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public OrderResponse getOrderById(Long orderId, User user) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        // Visibility / tracking check: Admin, Buyer of the order, or Supplier of the order can track
        boolean isAdmin = user.getRole() == Role.ADMIN;
        boolean isBuyer = order.getBuyer().getId().equals(user.getId());
        boolean isSupplier = order.getSupplier().getId().equals(user.getId());

        if (!isAdmin && !isBuyer && !isSupplier) {
            throw new AccessDeniedException("You are not authorized to view or track this order");
        }

        return mapToResponse(order);
    }

    private OrderResponse mapToResponse(Order order) {
        return new OrderResponse(
                order.getId(),
                order.getBuyer().getId(),
                order.getBuyer().getName(),
                order.getSupplier().getId(),
                order.getSupplier().getName(),
                order.getTotalAmount(),
                order.getOrderDate(),
                order.getStatus()
        );
    }
}
