package com.techsupply.hub.dto;

public class RfqItemResponse {

    private Long id;
    private Long productId;
    private String productName;
    private Integer quantity;

    // Constructors
    public RfqItemResponse() {
    }

    public RfqItemResponse(Long id, Long productId, String productName, Integer quantity) {
        this.id = id;
        this.productId = productId;
        this.productName = productName;
        this.quantity = quantity;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}
