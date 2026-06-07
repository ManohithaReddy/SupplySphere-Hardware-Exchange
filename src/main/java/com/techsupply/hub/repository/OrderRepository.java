package com.techsupply.hub.repository;

import com.techsupply.hub.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.Pageable;
import com.techsupply.hub.dto.TopProductResponse;
import java.math.BigDecimal;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    List<Order> findByBuyerIdOrderByOrderDateDesc(Long buyerId);
    
    List<Order> findBySupplierIdOrderByOrderDateDesc(Long supplierId);
    
    List<Order> findAllByOrderByOrderDateDesc();

    @Query("SELECT COUNT(o) FROM Order o WHERE o.buyer.id = :buyerId")
    long countByBuyerId(@Param("buyerId") Long buyerId);

    @Query("SELECT COALESCE(SUM(o.totalAmount), 0) FROM Order o WHERE o.buyer.id = :buyerId AND o.status <> com.techsupply.hub.entity.OrderStatus.CANCELLED")
    BigDecimal sumTotalAmountByBuyerId(@Param("buyerId") Long buyerId);

    @Query("SELECT COALESCE(SUM(o.totalAmount), 0) FROM Order o WHERE o.supplier.id = :supplierId AND o.status <> com.techsupply.hub.entity.OrderStatus.CANCELLED")
    BigDecimal sumTotalAmountBySupplierId(@Param("supplierId") Long supplierId);

    @Query("SELECT COALESCE(SUM(o.quotation.rfq.quantity), 0) FROM Order o WHERE o.supplier.id = :supplierId AND o.status <> com.techsupply.hub.entity.OrderStatus.CANCELLED")
    long sumQuantityBySupplierId(@Param("supplierId") Long supplierId);

    @Query("SELECT COUNT(o) FROM Order o WHERE o.supplier.id = :supplierId")
    long countBySupplierId(@Param("supplierId") Long supplierId);

    @Query("SELECT COALESCE(SUM(o.totalAmount), 0) FROM Order o WHERE o.status <> com.techsupply.hub.entity.OrderStatus.CANCELLED")
    BigDecimal sumTotalAmountAll();

    @Query("SELECT COUNT(o) FROM Order o")
    long countAllOrders();

    @Query("SELECT new com.techsupply.hub.dto.TopProductResponse(p.id, p.name, SUM(o.quotation.rfq.quantity), SUM(o.totalAmount)) " +
           "FROM Order o " +
           "JOIN o.quotation q " +
           "JOIN q.rfq r " +
           "JOIN r.product p " +
           "WHERE o.status <> com.techsupply.hub.entity.OrderStatus.CANCELLED " +
           "GROUP BY p.id, p.name " +
           "ORDER BY SUM(o.quotation.rfq.quantity) DESC")
    List<TopProductResponse> findTopProducts(Pageable pageable);
}
