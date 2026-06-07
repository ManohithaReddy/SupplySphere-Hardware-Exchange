package com.techsupply.hub.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public class RfqRequest {

    @NotBlank(message = "Title is required")
    private String title;

    private String description;

    @NotEmpty(message = "At least one item is required")
    @Valid
    private List<RfqItemRequest> items;

    // Constructors
    public RfqRequest() {
    }

    public RfqRequest(String title, String description, List<RfqItemRequest> items) {
        this.title = title;
        this.description = description;
        this.items = items;
    }

    // Getters and Setters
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

    public List<RfqItemRequest> getItems() {
        return items;
    }

    public void setItems(List<RfqItemRequest> items) {
        this.items = items;
    }
}
