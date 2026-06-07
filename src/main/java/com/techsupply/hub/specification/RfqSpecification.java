package com.techsupply.hub.specification;

import com.techsupply.hub.entity.Rfq;
import com.techsupply.hub.entity.RfqItem;
import com.techsupply.hub.entity.RfqStatus;
import com.techsupply.hub.entity.Product;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDateTime;

public class RfqSpecification {

    public static Specification<Rfq> hasStatus(RfqStatus status) {
        return (root, query, cb) -> {
            if (status == null) {
                return cb.conjunction();
            }
            return cb.equal(root.get("status"), status);
        };
    }

    public static Specification<Rfq> createdAfter(LocalDateTime startDate) {
        return (root, query, cb) -> {
            if (startDate == null) {
                return cb.conjunction();
            }
            return cb.greaterThanOrEqualTo(root.get("createdAt"), startDate);
        };
    }

    public static Specification<Rfq> createdBefore(LocalDateTime endDate) {
        return (root, query, cb) -> {
            if (endDate == null) {
                return cb.conjunction();
            }
            return cb.lessThanOrEqualTo(root.get("createdAt"), endDate);
        };
    }

    public static Specification<Rfq> hasCategoryId(Long categoryId) {
        return (root, query, cb) -> {
            if (categoryId == null) {
                return cb.conjunction();
            }
            
            // Join RFQ -> RfqItem -> Product -> Category
            Join<Rfq, RfqItem> itemsJoin = root.join("items", JoinType.LEFT);
            Join<RfqItem, Product> productJoin = itemsJoin.join("product", JoinType.LEFT);
            
            // Set distinct to avoid duplicate records from the OneToMany join
            if (query.getResultType() != Long.class) {
                query.distinct(true);
            }
            
            return cb.equal(productJoin.get("category").get("id"), categoryId);
        };
    }

    public static Specification<Rfq> hasBuyerId(Long buyerId) {
        return (root, query, cb) -> {
            if (buyerId == null) {
                return cb.conjunction();
            }
            return cb.equal(root.get("buyer").get("id"), buyerId);
        };
    }
}
