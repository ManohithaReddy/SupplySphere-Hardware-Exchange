package com.techsupply.hub.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "negotiation_messages")
public class NegotiationMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id", nullable = false)
    private User sender;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "receiver_id", nullable = false)
    private User receiver;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "rfq_id", nullable = false)
    private Rfq rfq;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(nullable = false)
    private LocalDateTime timestamp;

    // Constructors
    public NegotiationMessage() {
    }

    public NegotiationMessage(Long id, User sender, User receiver, Rfq rfq, String message, LocalDateTime timestamp) {
        this.id = id;
        this.sender = sender;
        this.receiver = receiver;
        this.rfq = rfq;
        this.message = message;
        this.timestamp = timestamp;
    }

    // Builder pattern
    public static NegotiationMessageBuilder builder() {
        return new NegotiationMessageBuilder();
    }

    public static class NegotiationMessageBuilder {
        private Long id;
        private User sender;
        private User receiver;
        private Rfq rfq;
        private String message;
        private LocalDateTime timestamp;

        public NegotiationMessageBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public NegotiationMessageBuilder sender(User sender) {
            this.sender = sender;
            return this;
        }

        public NegotiationMessageBuilder receiver(User receiver) {
            this.receiver = receiver;
            return this;
        }

        public NegotiationMessageBuilder rfq(Rfq rfq) {
            this.rfq = rfq;
            return this;
        }

        public NegotiationMessageBuilder message(String message) {
            this.message = message;
            return this;
        }

        public NegotiationMessageBuilder timestamp(LocalDateTime timestamp) {
            this.timestamp = timestamp;
            return this;
        }

        public NegotiationMessage build() {
            return new NegotiationMessage(id, sender, receiver, rfq, message, timestamp);
        }
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getSender() {
        return sender;
    }

    public void setSender(User sender) {
        this.sender = sender;
    }

    public User getReceiver() {
        return receiver;
    }

    public void setReceiver(User receiver) {
        this.receiver = receiver;
    }

    public Rfq getRfq() {
        return rfq;
    }

    public void setRfq(Rfq rfq) {
        this.rfq = rfq;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
