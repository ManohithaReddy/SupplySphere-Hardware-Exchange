package com.techsupply.hub.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "rfq_items")
public class RfqItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "rfq_id", nullable = false)
    private Rfq rfq;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(nullable = false)
    private Integer quantity;

    // Constructors
    public RfqItem() {
    }

    public RfqItem(Long id, Rfq rfq, Product product, Integer quantity) {
        this.id = id;
        this.rfq = rfq;
        this.product = product;
        this.quantity = quantity;
    }

    // Builder pattern
    public static RfqItemBuilder builder() {
        return new RfqItemBuilder();
    }

    public static class RfqItemBuilder {
        private Long id;
        private Rfq rfq;
        private Product product;
        private Integer quantity;

        public RfqItemBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public RfqItemBuilder rfq(Rfq rfq) {
            this.rfq = rfq;
            return this;
        }

        public RfqItemBuilder product(Product product) {
            this.product = product;
            return this;
        }

        public RfqItemBuilder quantity(Integer quantity) {
            this.quantity = quantity;
            return this;
        }

        public RfqItem build() {
            return new RfqItem(id, rfq, product, quantity);
        }
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Rfq getRfq() {
        return rfq;
    }

    public void setRfq(Rfq rfq) {
        this.rfq = rfq;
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
}
