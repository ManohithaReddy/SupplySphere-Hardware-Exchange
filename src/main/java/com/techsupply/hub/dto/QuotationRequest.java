package com.techsupply.hub.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public class QuotationRequest {

    @NotNull(message = "RFQ ID is required")
    private Long rfqId;

    @NotNull(message = "Quoted price is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Quoted price must be greater than 0.0")
    private BigDecimal quotedPrice;

    @NotBlank(message = "Delivery time description is required")
    private String deliveryTime;

    private String message;

    // Constructors
    public QuotationRequest() {
    }

    public QuotationRequest(Long rfqId, BigDecimal quotedPrice, String deliveryTime, String message) {
        this.rfqId = rfqId;
        this.quotedPrice = quotedPrice;
        this.deliveryTime = deliveryTime;
        this.message = message;
    }

    // Getters and Setters
    public Long getRfqId() {
        return rfqId;
    }

    public void setRfqId(Long rfqId) {
        this.rfqId = rfqId;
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
}
