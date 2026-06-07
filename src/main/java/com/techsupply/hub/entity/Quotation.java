package com.techsupply.hub.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "quotations")
public class Quotation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "rfq_id", nullable = false)
    private Rfq rfq;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "supplier_id", nullable = false)
    private User supplier;

    @Column(name = "quoted_price", nullable = false, precision = 12, scale = 2)
    private BigDecimal quotedPrice;

    @Column(name = "delivery_time", nullable = false)
    private String deliveryTime;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private QuotationStatus status;

    // Constructors
    public Quotation() {
    }

    public Quotation(Long id, Rfq rfq, User supplier, BigDecimal quotedPrice, String deliveryTime, String message, QuotationStatus status) {
        this.id = id;
        this.rfq = rfq;
        this.supplier = supplier;
        this.quotedPrice = quotedPrice;
        this.deliveryTime = deliveryTime;
        this.message = message;
        this.status = status;
    }

    // Builder pattern
    public static QuotationBuilder builder() {
        return new QuotationBuilder();
    }

    public static class QuotationBuilder {
        private Long id;
        private Rfq rfq;
        private User supplier;
        private BigDecimal quotedPrice;
        private String deliveryTime;
        private String message;
        private QuotationStatus status;

        public QuotationBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public QuotationBuilder rfq(Rfq rfq) {
            this.rfq = rfq;
            return this;
        }

        public QuotationBuilder supplier(User supplier) {
            this.supplier = supplier;
            return this;
        }

        public QuotationBuilder quotedPrice(BigDecimal quotedPrice) {
            this.quotedPrice = quotedPrice;
            return this;
        }

        public QuotationBuilder deliveryTime(String deliveryTime) {
            this.deliveryTime = deliveryTime;
            return this;
        }

        public QuotationBuilder message(String message) {
            this.message = message;
            return this;
        }

        public QuotationBuilder status(QuotationStatus status) {
            this.status = status;
            return this;
        }

        public Quotation build() {
            return new Quotation(id, rfq, supplier, quotedPrice, deliveryTime, message, status);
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

    public User getSupplier() {
        return supplier;
    }

    public void setSupplier(User supplier) {
        this.supplier = supplier;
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
