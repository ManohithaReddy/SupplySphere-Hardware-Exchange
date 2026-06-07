package com.techsupply.hub.dto;

import com.techsupply.hub.entity.QuotationStatus;
import java.math.BigDecimal;

public class QuotationResponse {
    private Long id;
    private Long rfqId;
    private Long supplierId;
    private String supplierName;
    private BigDecimal quotedPrice;
    private String deliveryTime;
    private String message;
    private QuotationStatus status;

    // Constructors
    public QuotationResponse() {
    }

    public QuotationResponse(Long id, Long rfqId, Long supplierId, String supplierName, BigDecimal quotedPrice, String deliveryTime, String message, QuotationStatus status) {
        this.id = id;
        this.rfqId = rfqId;
        this.supplierId = supplierId;
        this.supplierName = supplierName;
        this.quotedPrice = quotedPrice;
        this.deliveryTime = deliveryTime;
        this.message = message;
        this.status = status;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getRfqId() {
        return rfqId;
    }

    public void setRfqId(Long rfqId) {
        this.rfqId = rfqId;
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

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public QuotationStatus getStatus() {
        return status;
    }

    public void setStatus(QuotationStatus status) {
        this.status = status;
    }
}
