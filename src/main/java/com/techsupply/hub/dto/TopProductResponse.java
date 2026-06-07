package com.techsupply.hub.dto;

import java.math.BigDecimal;

public class TopProductResponse {
    private Long id;
    private String name;
    private Long quantitySold;
    private BigDecimal totalRevenue;

    public TopProductResponse() {
    }

    public TopProductResponse(Long id, String name, Long quantitySold, BigDecimal totalRevenue) {
        this.id = id;
        this.name = name;
        this.quantitySold = quantitySold;
        this.totalRevenue = totalRevenue;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long getQuantitySold() {
        return quantitySold;
    }

    public void setQuantitySold(Long quantitySold) {
        this.quantitySold = quantitySold;
    }

    public BigDecimal getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(BigDecimal totalRevenue) {
        this.totalRevenue = totalRevenue;
    }
}
