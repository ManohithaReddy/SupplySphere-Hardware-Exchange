package com.techsupply.hub.dto;

import java.math.BigDecimal;

public class QuotationBuyerDashboardResponse {
    private long quotationsReceived;
    private long acceptedQuotations;
    private long pendingQuotations;
    private long rejectedQuotations;
    private BigDecimal lowestAcceptedPrice;
    private BigDecimal totalAcceptedValue;

    public QuotationBuyerDashboardResponse() {
    }

    public QuotationBuyerDashboardResponse(long quotationsReceived, long acceptedQuotations,
                                           long pendingQuotations, long rejectedQuotations,
                                           BigDecimal lowestAcceptedPrice, BigDecimal totalAcceptedValue) {
        this.quotationsReceived = quotationsReceived;
        this.acceptedQuotations = acceptedQuotations;
        this.pendingQuotations = pendingQuotations;
        this.rejectedQuotations = rejectedQuotations;
        this.lowestAcceptedPrice = lowestAcceptedPrice;
        this.totalAcceptedValue = totalAcceptedValue;
    }

    public long getQuotationsReceived() {
        return quotationsReceived;
    }

    public void setQuotationsReceived(long quotationsReceived) {
        this.quotationsReceived = quotationsReceived;
    }

    public long getAcceptedQuotations() {
        return acceptedQuotations;
    }

    public void setAcceptedQuotations(long acceptedQuotations) {
        this.acceptedQuotations = acceptedQuotations;
    }

    public long getPendingQuotations() {
        return pendingQuotations;
    }

    public void setPendingQuotations(long pendingQuotations) {
        this.pendingQuotations = pendingQuotations;
    }

    public long getRejectedQuotations() {
        return rejectedQuotations;
    }

    public void setRejectedQuotations(long rejectedQuotations) {
        this.rejectedQuotations = rejectedQuotations;
    }

    public BigDecimal getLowestAcceptedPrice() {
        return lowestAcceptedPrice;
    }

    public void setLowestAcceptedPrice(BigDecimal lowestAcceptedPrice) {
        this.lowestAcceptedPrice = lowestAcceptedPrice;
    }

    public BigDecimal getTotalAcceptedValue() {
        return totalAcceptedValue;
    }

    public void setTotalAcceptedValue(BigDecimal totalAcceptedValue) {
        this.totalAcceptedValue = totalAcceptedValue;
    }
}
