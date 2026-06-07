package com.techsupply.hub.dto;

import com.techsupply.hub.entity.RfqStatus;

import java.math.BigDecimal;
import java.util.List;

public class QuotationComparisonResponse {

    private Long rfqId;
    private String rfqTitle;
    private RfqStatus rfqStatus;
    private int totalQuotations;
    private BigDecimal lowestPrice;
    private BigDecimal highestPrice;
    private BigDecimal averagePrice;
    private List<QuotationComparisonItem> quotations;

    // Constructors
    public QuotationComparisonResponse() {
    }

    public QuotationComparisonResponse(Long rfqId, String rfqTitle, RfqStatus rfqStatus, int totalQuotations,
                                       BigDecimal lowestPrice, BigDecimal highestPrice, BigDecimal averagePrice,
                                       List<QuotationComparisonItem> quotations) {
        this.rfqId = rfqId;
        this.rfqTitle = rfqTitle;
        this.rfqStatus = rfqStatus;
        this.totalQuotations = totalQuotations;
        this.lowestPrice = lowestPrice;
        this.highestPrice = highestPrice;
        this.averagePrice = averagePrice;
        this.quotations = quotations;
    }

    // Getters and Setters
    public Long getRfqId() {
        return rfqId;
    }

    public void setRfqId(Long rfqId) {
        this.rfqId = rfqId;
    }

    public String getRfqTitle() {
        return rfqTitle;
    }

    public void setRfqTitle(String rfqTitle) {
        this.rfqTitle = rfqTitle;
    }

    public RfqStatus getRfqStatus() {
        return rfqStatus;
    }

    public void setRfqStatus(RfqStatus rfqStatus) {
        this.rfqStatus = rfqStatus;
    }

    public int getTotalQuotations() {
        return totalQuotations;
    }

    public void setTotalQuotations(int totalQuotations) {
        this.totalQuotations = totalQuotations;
    }

    public BigDecimal getLowestPrice() {
        return lowestPrice;
    }

    public void setLowestPrice(BigDecimal lowestPrice) {
        this.lowestPrice = lowestPrice;
    }

    public BigDecimal getHighestPrice() {
        return highestPrice;
    }

    public void setHighestPrice(BigDecimal highestPrice) {
        this.highestPrice = highestPrice;
    }

    public BigDecimal getAveragePrice() {
        return averagePrice;
    }

    public void setAveragePrice(BigDecimal averagePrice) {
        this.averagePrice = averagePrice;
    }

    public List<QuotationComparisonItem> getQuotations() {
        return quotations;
    }

    public void setQuotations(List<QuotationComparisonItem> quotations) {
        this.quotations = quotations;
    }

    // Nested comparison item with rank and flags
    public static class QuotationComparisonItem {
        private Long quotationId;
        private Long supplierId;
        private String supplierName;
        private BigDecimal quotedPrice;
        private String deliveryTime;
        private int deliveryDays;
        private String message;
        private String status;
        private int priceRank;
        private boolean lowestPriceFlag;
        private boolean fastestDeliveryFlag;

        // Constructors
        public QuotationComparisonItem() {
        }

        // Getters and Setters
        public Long getQuotationId() {
            return quotationId;
        }

        public void setQuotationId(Long quotationId) {
            this.quotationId = quotationId;
        }

        public Long getSupplierId() {
            return supplierId;
        }

        public void setSupplierId(Long supplierId) {
            this.supplierId = supplierId;
        }

        public String getSupplierName() {
            return supplierName;
        }

        public void setSupplierName(String supplierName) {
            this.supplierName = supplierName;
        }

        public BigDecimal getQuotedPrice() {
            return quotedPrice;
        }

        public void setQuotedPrice(BigDecimal quotedPrice) {
            this.quotedPrice = quotedPrice;
        }

        public String getDeliveryTime() {
            return deliveryTime;
        }

        public void setDeliveryTime(String deliveryTime) {
            this.deliveryTime = deliveryTime;
        }

        public int getDeliveryDays() {
            return deliveryDays;
        }

        public void setDeliveryDays(int deliveryDays) {
            this.deliveryDays = deliveryDays;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }

        public int getPriceRank() {
            return priceRank;
        }

        public void setPriceRank(int priceRank) {
            this.priceRank = priceRank;
        }

        public boolean isLowestPriceFlag() {
            return lowestPriceFlag;
        }

        public void setLowestPriceFlag(boolean lowestPriceFlag) {
            this.lowestPriceFlag = lowestPriceFlag;
        }

        public boolean isFastestDeliveryFlag() {
            return fastestDeliveryFlag;
        }

        public void setFastestDeliveryFlag(boolean fastestDeliveryFlag) {
            this.fastestDeliveryFlag = fastestDeliveryFlag;
        }
    }
}
