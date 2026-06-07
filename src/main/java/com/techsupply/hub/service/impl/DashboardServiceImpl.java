package com.techsupply.hub.service.impl;

import com.techsupply.hub.dto.AdminDashboardResponse;
import com.techsupply.hub.dto.BuyerDashboardResponse;
import com.techsupply.hub.dto.SupplierDashboardResponse;
import com.techsupply.hub.dto.TopProductResponse;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.repository.OrderRepository;
import com.techsupply.hub.repository.RfqRepository;
import com.techsupply.hub.repository.UserRepository;
import com.techsupply.hub.service.DashboardService;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final RfqRepository rfqRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;

    public DashboardServiceImpl(
            RfqRepository rfqRepository,
            OrderRepository orderRepository,
            UserRepository userRepository
    ) {
        this.rfqRepository = rfqRepository;
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
    }

    @Override
    public BuyerDashboardResponse getBuyerDashboard(User buyer) {
        long rfqsSent = rfqRepository.countByBuyerId(buyer.getId());
        long ordersPlaced = orderRepository.countByBuyerId(buyer.getId());
        BigDecimal totalSpending = orderRepository.sumTotalAmountByBuyerId(buyer.getId());

        return new BuyerDashboardResponse(rfqsSent, ordersPlaced, totalSpending);
    }

    @Override
    public SupplierDashboardResponse getSupplierDashboard(User supplier) {
        BigDecimal totalRevenue = orderRepository.sumTotalAmountBySupplierId(supplier.getId());
        long productsSold = orderRepository.sumQuantityBySupplierId(supplier.getId());
        long ordersReceived = orderRepository.countBySupplierId(supplier.getId());

        return new SupplierDashboardResponse(totalRevenue, productsSold, ordersReceived);
    }

    @Override
    public AdminDashboardResponse getAdminDashboard() {
        long totalUsers = userRepository.countAllUsers();
        BigDecimal totalRevenue = orderRepository.sumTotalAmountAll();
        long totalOrders = orderRepository.countAllOrders();
        List<TopProductResponse> topProducts = orderRepository.findTopProducts(PageRequest.of(0, 5));

        return new AdminDashboardResponse(totalUsers, totalRevenue, totalOrders, topProducts);
    }
}
