package com.techsupply.hub.repository;

import com.techsupply.hub.entity.Rfq;
import com.techsupply.hub.entity.RfqStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

@Repository
public interface RfqRepository extends JpaRepository<Rfq, Long>, JpaSpecificationExecutor<Rfq> {
    
    List<Rfq> findByBuyerId(Long buyerId);
    
    List<Rfq> findByProductId(Long productId);
    
    List<Rfq> findByStatus(RfqStatus status);

    @Query("SELECT COUNT(r) FROM Rfq r WHERE r.buyer.id = :buyerId")
    long countByBuyerId(@Param("buyerId") Long buyerId);

    long countByStatus(RfqStatus status);

    long countByBuyerIdAndStatus(Long buyerId, RfqStatus status);

    @Query("SELECT r.status, COUNT(r) FROM Rfq r GROUP BY r.status")
    List<Object[]> countRfqsGroupByStatus();
}

