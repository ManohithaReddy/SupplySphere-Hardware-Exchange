package com.techsupply.hub.repository;

import com.techsupply.hub.entity.Quotation;
import com.techsupply.hub.entity.QuotationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface QuotationRepository extends JpaRepository<Quotation, Long> {
    
    List<Quotation> findByRfqId(Long rfqId);
    
    List<Quotation> findBySupplierId(Long supplierId);
    
    List<Quotation> findByRfqIdOrderByQuotedPriceAsc(Long rfqId);

    List<Quotation> findByRfqIdAndStatus(Long rfqId, QuotationStatus status);

    @Query("SELECT COUNT(DISTINCT q.rfq.id) FROM Quotation q WHERE q.supplier.id = :supplierId")
    long countDistinctRfqIdBySupplierId(@Param("supplierId") Long supplierId);

    @Modifying
    @Query("UPDATE Quotation q SET q.status = :newStatus WHERE q.rfq.id = :rfqId AND q.id <> :acceptedId AND q.status = :currentStatus")
    int rejectOtherQuotations(@Param("rfqId") Long rfqId,
                              @Param("acceptedId") Long acceptedId,
                              @Param("currentStatus") QuotationStatus currentStatus,
                              @Param("newStatus") QuotationStatus newStatus);

    // ── Supplier Dashboard Aggregations ──

    long countBySupplierId(Long supplierId);

    long countBySupplierIdAndStatus(Long supplierId, QuotationStatus status);

    @Query("SELECT COALESCE(SUM(q.quotedPrice), 0) FROM Quotation q WHERE q.supplier.id = :supplierId")
    BigDecimal sumQuotedPriceBySupplierId(@Param("supplierId") Long supplierId);

    @Query("SELECT COALESCE(SUM(q.quotedPrice), 0) FROM Quotation q WHERE q.supplier.id = :supplierId AND q.status = :status")
    BigDecimal sumQuotedPriceBySupplierIdAndStatus(@Param("supplierId") Long supplierId,
                                                   @Param("status") QuotationStatus status);

    // ── Buyer Dashboard Aggregations ──

    @Query("SELECT COUNT(q) FROM Quotation q WHERE q.rfq.buyer.id = :buyerId")
    long countByRfqBuyerId(@Param("buyerId") Long buyerId);

    @Query("SELECT COUNT(q) FROM Quotation q WHERE q.rfq.buyer.id = :buyerId AND q.status = :status")
    long countByRfqBuyerIdAndStatus(@Param("buyerId") Long buyerId, @Param("status") QuotationStatus status);

    @Query("SELECT COALESCE(MIN(q.quotedPrice), 0) FROM Quotation q WHERE q.rfq.buyer.id = :buyerId AND q.status = 'ACCEPTED'")
    BigDecimal findLowestAcceptedPriceByBuyerId(@Param("buyerId") Long buyerId);

    @Query("SELECT COALESCE(SUM(q.quotedPrice), 0) FROM Quotation q WHERE q.rfq.buyer.id = :buyerId AND q.status = 'ACCEPTED'")
    BigDecimal sumAcceptedValueByBuyerId(@Param("buyerId") Long buyerId);

    // ── Admin Dashboard Aggregations ──

    @Query("SELECT q.status, COUNT(q) FROM Quotation q GROUP BY q.status")
    List<Object[]> countQuotationsGroupByStatus();

    @Query("SELECT COALESCE(SUM(q.quotedPrice), 0) FROM Quotation q")
    BigDecimal sumAllQuotedPrice();

    @Query("SELECT COALESCE(AVG(q.quotedPrice), 0) FROM Quotation q")
    BigDecimal avgQuotedPrice();
}

