package com.techsupply.hub.dto;

import java.math.BigDecimal;

public class QuotationSupplierDashboardResponse {
    private long totalQuotations;
    private long acceptedQuotations;
    private long rejectedQuotations;
    private long pendingQuotations;
    private BigDecimal totalQuotedValue;
    private BigDecimal acceptedValue;

    public QuotationSupplierDashboardResponse() {
    }

    public QuotationSupplierDashboardResponse(long totalQuotations, long acceptedQuotations,
                                              long rejectedQuotations, long pendingQuotations,
                                              BigDecimal totalQuotedValue, BigDecimal acceptedValue) {
        this.totalQuotations = totalQuotations;
        this.acceptedQuotations = acceptedQuotations;
        this.rejectedQuotations = rejectedQuotations;
        this.pendingQuotations = pendingQuotations;
        this.totalQuotedValue = totalQuotedValue;
        this.acceptedValue = acceptedValue;
    }

    public long getTotalQuotations() {
        return totalQuotations;
    }

    public void setTotalQuotations(long totalQuotations) {
        this.totalQuotations = totalQuotations;
    }

    public long getAcceptedQuotations() {
        return acceptedQuotations;
    }

    public void setAcceptedQuotations(long acceptedQuotations) {
        this.acceptedQuotations = acceptedQuotations;
    }

    public long getRejectedQuotations() {
        return rejectedQuotations;
    }

    public void setRejectedQuotations(long rejectedQuotations) {
        this.rejectedQuotations = rejectedQuotations;
    }

    public long getPendingQuotations() {
        return pendingQuotations;
    }

    public void setPendingQuotations(long pendingQuotations) {
        this.pendingQuotations = pendingQuotations;
    }

    public BigDecimal getTotalQuotedValue() {
        return totalQuotedValue;
    }

    public void setTotalQuotedValue(BigDecimal totalQuotedValue) {
        this.totalQuotedValue = totalQuotedValue;
    }

    public BigDecimal getAcceptedValue() {
        return acceptedValue;
    }

    public void setAcceptedValue(BigDecimal acceptedValue) {
        this.acceptedValue = acceptedValue;
    }
}
