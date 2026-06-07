package com.techsupply.hub.dto;

import com.techsupply.hub.entity.RfqStatus;
import java.time.LocalDateTime;
import java.util.List;

public class RfqResponse {
    private Long id;
    private Long buyerId;
    private String buyerName;
    private String title;
    private String description;
    private RfqStatus status;
    private LocalDateTime createdAt;
    private List<RfqItemResponse> items;

    // Constructors
    public RfqResponse() {
    }

    public RfqResponse(Long id, Long buyerId, String buyerName, String title, String description, RfqStatus status, LocalDateTime createdAt, List<RfqItemResponse> items) {
        this.id = id;
        this.buyerId = buyerId;
        this.buyerName = buyerName;
        this.title = title;
        this.description = description;
        this.status = status;
        this.createdAt = createdAt;
        this.items = items;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getBuyerId() {
        return buyerId;
    }

    public void setBuyerId(Long buyerId) {
        this.buyerId = buyerId;
    }

    public String getBuyerName() {
        return buyerName;
    }

    public void setBuyerName(String buyerName) {
        this.buyerName = buyerName;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public RfqStatus getStatus() {
        return status;
    }

    public void setStatus(RfqStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<RfqItemResponse> getItems() {
        return items;
    }

    public void setItems(List<RfqItemResponse> items) {
        this.items = items;
    }
}
