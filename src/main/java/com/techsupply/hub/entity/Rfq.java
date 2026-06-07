package com.techsupply.hub.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "rfqs")
public class Rfq {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "buyer_id", nullable = false)
    private User buyer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id")
    private Product product;

    private Integer quantity;

    @Column(name = "requirement_description", columnDefinition = "TEXT")
    private String requirementDescription;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RfqStatus status;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "rfq", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<RfqItem> items = new ArrayList<>();

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // Constructors
    public Rfq() {
    }

    public Rfq(Long id, User buyer, Product product, Integer quantity, String requirementDescription, RfqStatus status) {
        this.id = id;
        this.buyer = buyer;
        this.product = product;
        this.quantity = quantity;
        this.requirementDescription = requirementDescription;
        this.status = status;
    }

    public Rfq(Long id, User buyer, Product product, Integer quantity, String requirementDescription, RfqStatus status, String title, String description, LocalDateTime createdAt) {
        this.id = id;
        this.buyer = buyer;
        this.product = product;
        this.quantity = quantity;
        this.requirementDescription = requirementDescription;
        this.status = status;
        this.title = title;
        this.description = description;
        this.createdAt = createdAt;
    }

    // Builder pattern
    public static RfqBuilder builder() {
        return new RfqBuilder();
    }

    public static class RfqBuilder {
        private Long id;
        private User buyer;
        private Product product;
        private Integer quantity;
        private String requirementDescription;
        private RfqStatus status;
        private String title;
        private String description;
        private LocalDateTime createdAt;

        public RfqBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public RfqBuilder buyer(User buyer) {
            this.buyer = buyer;
            return this;
        }

        public RfqBuilder product(Product product) {
            this.product = product;
            return this;
        }

        public RfqBuilder quantity(Integer quantity) {
            this.quantity = quantity;
            return this;
        }

        public RfqBuilder requirementDescription(String requirementDescription) {
            this.requirementDescription = requirementDescription;
            return this;
        }

        public RfqBuilder status(RfqStatus status) {
            this.status = status;
            return this;
        }

        public RfqBuilder title(String title) {
            this.title = title;
            return this;
        }

        public RfqBuilder description(String description) {
            this.description = description;
            return this;
        }

        public RfqBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public Rfq build() {
            return new Rfq(id, buyer, product, quantity, requirementDescription, status, title, description, createdAt);
        }
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getBuyer() {
        return buyer;
    }

    public void setBuyer(User buyer) {
        this.buyer = buyer;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getRequirementDescription() {
        return requirementDescription;
    }

    public void setRequirementDescription(String requirementDescription) {
        this.requirementDescription = requirementDescription;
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

    public List<RfqItem> getItems() {
        return items;
    }

    public void setItems(List<RfqItem> items) {
        this.items = items;
    }
}
