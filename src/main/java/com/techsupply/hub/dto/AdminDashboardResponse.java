package com.techsupply.hub.dto;

import java.math.BigDecimal;
import java.util.List;

public class AdminDashboardResponse {
    private long totalUsers;
    private BigDecimal totalRevenue;
    private long totalOrders;
    private List<TopProductResponse> topProducts;

    public AdminDashboardResponse() {
    }

    public AdminDashboardResponse(long totalUsers, BigDecimal totalRevenue, long totalOrders, List<TopProductResponse> topProducts) {
        this.totalUsers = totalUsers;
        this.totalRevenue = totalRevenue;
        this.totalOrders = totalOrders;
        this.topProducts = topProducts;
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public BigDecimal getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(BigDecimal totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public long getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(long totalOrders) {
        this.totalOrders = totalOrders;
    }

    public List<TopProductResponse> getTopProducts() {
        return topProducts;
    }

    public void setTopProducts(List<TopProductResponse> topProducts) {
        this.topProducts = topProducts;
    }
}
