package com.techsupply.hub.dto;

import com.techsupply.hub.entity.QuotationStatus;

import java.math.BigDecimal;
import java.util.Map;

public class QuotationAdminDashboardResponse {
    private long totalQuotations;
    private Map<QuotationStatus, Long> quotationsByStatus;
    private BigDecimal totalQuotedValue;
    private BigDecimal averageQuotedPrice;

    public QuotationAdminDashboardResponse() {
    }

    public QuotationAdminDashboardResponse(long totalQuotations, Map<QuotationStatus, Long> quotationsByStatus,
                                           BigDecimal totalQuotedValue, BigDecimal averageQuotedPrice) {
        this.totalQuotations = totalQuotations;
        this.quotationsByStatus = quotationsByStatus;
        this.totalQuotedValue = totalQuotedValue;
        this.averageQuotedPrice = averageQuotedPrice;
    }

    public long getTotalQuotations() {
        return totalQuotations;
    }

    public void setTotalQuotations(long totalQuotations) {
        this.totalQuotations = totalQuotations;
    }

    public Map<QuotationStatus, Long> getQuotationsByStatus() {
        return quotationsByStatus;
    }

    public void setQuotationsByStatus(Map<QuotationStatus, Long> quotationsByStatus) {
        this.quotationsByStatus = quotationsByStatus;
    }

    public BigDecimal getTotalQuotedValue() {
        return totalQuotedValue;
    }

    public void setTotalQuotedValue(BigDecimal totalQuotedValue) {
        this.totalQuotedValue = totalQuotedValue;
    }

    public BigDecimal getAverageQuotedPrice() {
        return averageQuotedPrice;
    }

    public void setAverageQuotedPrice(BigDecimal averageQuotedPrice) {
        this.averageQuotedPrice = averageQuotedPrice;
    }
}
