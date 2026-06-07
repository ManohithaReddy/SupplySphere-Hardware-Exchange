package com.techsupply.hub.dto;

import java.math.BigDecimal;

public class BuyerDashboardResponse {
    private long rfqsSent;
    private long ordersPlaced;
    private BigDecimal totalSpending;

    public BuyerDashboardResponse() {
    }

    public BuyerDashboardResponse(long rfqsSent, long ordersPlaced, BigDecimal totalSpending) {
        this.rfqsSent = rfqsSent;
        this.ordersPlaced = ordersPlaced;
        this.totalSpending = totalSpending;
    }

    public long getRfqsSent() {
        return rfqsSent;
    }

    public void setRfqsSent(long rfqsSent) {
        this.rfqsSent = rfqsSent;
    }

    public long getOrdersPlaced() {
        return ordersPlaced;
    }

    public void setOrdersPlaced(long ordersPlaced) {
        this.ordersPlaced = ordersPlaced;
    }

    public BigDecimal getTotalSpending() {
        return totalSpending;
    }

    public void setTotalSpending(BigDecimal totalSpending) {
        this.totalSpending = totalSpending;
    }
}
