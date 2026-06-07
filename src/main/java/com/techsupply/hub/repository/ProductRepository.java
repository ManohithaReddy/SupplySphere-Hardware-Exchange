package com.techsupply.hub.repository;

import com.techsupply.hub.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
    
    List<Product> findBySupplierId(Long supplierId);
    
    List<Product> findByCategoryId(Long categoryId);
}
