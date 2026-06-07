package com.techsupply.hub.service.impl;

import com.techsupply.hub.dto.*;
import com.techsupply.hub.entity.*;
import com.techsupply.hub.exception.ResourceNotFoundException;
import com.techsupply.hub.repository.ProductRepository;
import com.techsupply.hub.repository.QuotationRepository;
import com.techsupply.hub.repository.RfqItemRepository;
import com.techsupply.hub.repository.RfqRepository;
import com.techsupply.hub.service.NotificationService;
import com.techsupply.hub.service.RfqService;
import com.techsupply.hub.specification.RfqSpecification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class RfqServiceImpl implements RfqService {

    private final RfqRepository rfqRepository;
    private final RfqItemRepository rfqItemRepository;
    private final ProductRepository productRepository;
    private final NotificationService notificationService;
    private final QuotationRepository quotationRepository;

    public RfqServiceImpl(
            RfqRepository rfqRepository,
            RfqItemRepository rfqItemRepository,
            ProductRepository productRepository,
            NotificationService notificationService,
            QuotationRepository quotationRepository
    ) {
        this.rfqRepository = rfqRepository;
        this.rfqItemRepository = rfqItemRepository;
        this.productRepository = productRepository;
        this.notificationService = notificationService;
        this.quotationRepository = quotationRepository;
    }


    @Override
    @Transactional
    public RfqResponse createRfq(RfqRequest request, User buyer) {
        Rfq rfq = Rfq.builder()
                .buyer(buyer)
                .title(request.getTitle())
                .description(request.getDescription())
                .status(RfqStatus.OPEN)
                .build();

        Rfq savedRfq = rfqRepository.save(rfq);

        // Create RFQ items
        List<RfqItem> items = new ArrayList<>();
        for (RfqItemRequest itemRequest : request.getItems()) {
            Product product = productRepository.findById(itemRequest.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + itemRequest.getProductId()));

            RfqItem item = RfqItem.builder()
                    .rfq(savedRfq)
                    .product(product)
                    .quantity(itemRequest.getQuantity())
                    .build();
            items.add(item);
        }
        rfqItemRepository.saveAll(items);
        savedRfq.setItems(items);

        // Notify Buyer
        notificationService.createNotification(
                buyer,
                "RFQ Created",
                "Your Request for Quotation #" + savedRfq.getId() + " (" + request.getTitle() + ") with " + items.size() + " item(s) has been successfully created."
        );

        return mapToResponse(savedRfq);
    }

    @Override
    public RfqResponse getRfqById(Long id, User user) {
        Rfq rfq = rfqRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("RFQ not found with id: " + id));

        // Buyers see only their own; Suppliers see only OPEN; Admins see all
        if (user.getRole() == Role.BUYER && !rfq.getBuyer().getId().equals(user.getId())) {
            throw new AccessDeniedException("You are not authorized to view this RFQ");
        }
        if (user.getRole() == Role.SUPPLIER && rfq.getStatus() != RfqStatus.OPEN) {
            throw new AccessDeniedException("Suppliers can only view open RFQs");
        }

        return mapToResponse(rfq);
    }

    @Override
    public List<RfqResponse> getRfqsForUser(User user) {
        List<Rfq> rfqs;
        if (user.getRole() == Role.BUYER) {
            rfqs = rfqRepository.findByBuyerId(user.getId());
        } else if (user.getRole() == Role.SUPPLIER) {
            rfqs = rfqRepository.findByStatus(RfqStatus.OPEN);
        } else {
            // Admins view all RFQs
            rfqs = rfqRepository.findAll();
        }
        return rfqs.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public RfqResponse updateRfqStatus(Long id, RfqStatus status, User user) {
        Rfq rfq = rfqRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("RFQ not found with id: " + id));

        if (user.getRole() == Role.BUYER && !rfq.getBuyer().getId().equals(user.getId())) {
            throw new AccessDeniedException("You are not authorized to update this RFQ status");
        }

        rfq.setStatus(status);
        Rfq updatedRfq = rfqRepository.save(rfq);
        return mapToResponse(updatedRfq);
    }

    @Override
    @Transactional
    public RfqResponse updateRfq(Long id, RfqRequest request, User buyer) {
        Rfq rfq = rfqRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("RFQ not found with id: " + id));

        // Enforce ownership: Buyer can modify only their own RFQs
        if (!rfq.getBuyer().getId().equals(buyer.getId())) {
            throw new AccessDeniedException("You are not authorized to update this RFQ");
        }

        rfq.setTitle(request.getTitle());
        rfq.setDescription(request.getDescription());

        // Clear existing items and replace with new ones
        rfq.getItems().clear();

        List<RfqItem> newItems = new ArrayList<>();
        for (RfqItemRequest itemRequest : request.getItems()) {
            Product product = productRepository.findById(itemRequest.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + itemRequest.getProductId()));

            RfqItem item = RfqItem.builder()
                    .rfq(rfq)
                    .product(product)
                    .quantity(itemRequest.getQuantity())
                    .build();
            newItems.add(item);
        }
        rfq.getItems().addAll(newItems);

        Rfq updated = rfqRepository.save(rfq);
        return mapToResponse(updated);
    }

    @Override
    @Transactional
    public void deleteRfq(Long id, User buyer) {
        Rfq rfq = rfqRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("RFQ not found with id: " + id));

        // Enforce ownership: Buyer can delete only their own RFQs
        if (!rfq.getBuyer().getId().equals(buyer.getId())) {
            throw new AccessDeniedException("You are not authorized to delete this RFQ");
        }

        rfqRepository.delete(rfq);
    }

    @Override
    public List<RfqResponse> getLoggedInBuyerRfqs(User buyer) {
        return rfqRepository.findByBuyerId(buyer.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private RfqResponse mapToResponse(Rfq rfq) {
        List<RfqItemResponse> itemResponses = rfq.getItems() != null
                ? rfq.getItems().stream()
                    .map(item -> new RfqItemResponse(
                            item.getId(),
                            item.getProduct().getId(),
                            item.getProduct().getName(),
                            item.getQuantity()
                    ))
                    .collect(Collectors.toList())
                : new ArrayList<>();

        return new RfqResponse(
                rfq.getId(),
                rfq.getBuyer().getId(),
                rfq.getBuyer().getName(),
                rfq.getTitle(),
                rfq.getDescription(),
                rfq.getStatus(),
                rfq.getCreatedAt(),
                itemResponses
        );
    }

    @Override
    public Page<RfqResponse> searchRfqs(RfqStatus status, LocalDateTime startDate, LocalDateTime endDate, Long categoryId, Pageable pageable, User user) {
        Specification<Rfq> spec = Specification.where(RfqSpecification.hasStatus(status))
                .and(RfqSpecification.createdAfter(startDate))
                .and(RfqSpecification.createdBefore(endDate))
                .and(RfqSpecification.hasCategoryId(categoryId));

        if (user.getRole() == Role.BUYER) {
            spec = spec.and(RfqSpecification.hasBuyerId(user.getId()));
        } else if (user.getRole() == Role.SUPPLIER) {
            spec = spec.and(RfqSpecification.hasStatus(RfqStatus.OPEN));
        }

        return rfqRepository.findAll(spec, pageable)
                .map(this::mapToResponse);
    }

    @Override
    public RfqBuyerDashboardResponse getBuyerDashboard(User buyer) {
        long totalRfqs = rfqRepository.countByBuyerId(buyer.getId());
        long openRfqs = rfqRepository.countByBuyerIdAndStatus(buyer.getId(), RfqStatus.OPEN);
        long closedRfqs = rfqRepository.countByBuyerIdAndStatus(buyer.getId(), RfqStatus.CLOSED);

        return new RfqBuyerDashboardResponse(totalRfqs, openRfqs, closedRfqs);
    }

    @Override
    public RfqSupplierDashboardResponse getSupplierDashboard(User supplier) {
        long availableRfqs = rfqRepository.countByStatus(RfqStatus.OPEN);
        long respondedRfqs = quotationRepository.countDistinctRfqIdBySupplierId(supplier.getId());

        return new RfqSupplierDashboardResponse(availableRfqs, respondedRfqs);
    }

    @Override
    public RfqAdminDashboardResponse getAdminDashboard() {
        long totalRfqs = rfqRepository.count();

        List<Object[]> statusCountsObj = rfqRepository.countRfqsGroupByStatus();
        Map<RfqStatus, Long> statusCountsMap = new EnumMap<>(RfqStatus.class);

        // Pre-initialize all status counts to 0
        for (RfqStatus status : RfqStatus.values()) {
            statusCountsMap.put(status, 0L);
        }

        // Map database counts
        for (Object[] result : statusCountsObj) {
            RfqStatus status = (RfqStatus) result[0];
            Long count = (Long) result[1];
            if (status != null) {
                statusCountsMap.put(status, count);
            }
        }

        return new RfqAdminDashboardResponse(totalRfqs, statusCountsMap);
    }
}

