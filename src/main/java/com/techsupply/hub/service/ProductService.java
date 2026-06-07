package com.techsupply.hub.service;

import com.techsupply.hub.dto.ProductRequest;
import com.techsupply.hub.dto.ProductResponse;
import com.techsupply.hub.entity.User;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.util.List;

public interface ProductService {
    
    ProductResponse addProduct(ProductRequest request, User supplier);
    
    ProductResponse updateProduct(Long id, ProductRequest request, User supplier);
    
    void deleteProduct(Long id, User supplier);
    
    ProductResponse getProductById(Long id);
    
    List<ProductResponse> getAllProducts();

    Page<ProductResponse> searchProducts(
            String name,
            String brand,
            Long categoryId,
            Long supplierId,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Pageable pageable
    );

    ProductResponse uploadProductImage(Long id, MultipartFile file, User supplier);

    ProductResponse deleteProductImage(Long id, User supplier);
}
