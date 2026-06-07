package com.techsupply.hub.dto;

import java.math.BigDecimal;

public class SupplierDashboardResponse {
    private BigDecimal totalRevenue;
    private long productsSold;
    private long ordersReceived;

    public SupplierDashboardResponse() {
    }

    public SupplierDashboardResponse(BigDecimal totalRevenue, long productsSold, long ordersReceived) {
        this.totalRevenue = totalRevenue;
        this.productsSold = productsSold;
        this.ordersReceived = ordersReceived;
    }

    public BigDecimal getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(BigDecimal totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public long getProductsSold() {
        return productsSold;
    }

    public void setProductsSold(long productsSold) {
        this.productsSold = productsSold;
    }

    public long getOrdersReceived() {
        return ordersReceived;
    }

    public void setOrdersReceived(long ordersReceived) {
        this.ordersReceived = ordersReceived;
    }
}
