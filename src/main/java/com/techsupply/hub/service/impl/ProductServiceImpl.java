package com.techsupply.hub.service.impl;

import com.techsupply.hub.dto.ProductRequest;
import com.techsupply.hub.dto.ProductResponse;
import com.techsupply.hub.dto.RatingStatsResponse;
import com.techsupply.hub.entity.Category;
import com.techsupply.hub.entity.Product;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.exception.ResourceNotFoundException;
import com.techsupply.hub.repository.CategoryRepository;
import com.techsupply.hub.repository.ProductRepository;
import com.techsupply.hub.repository.ReviewRepository;
import com.techsupply.hub.service.CloudinaryService;
import com.techsupply.hub.service.ProductService;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import com.techsupply.hub.specification.ProductSpecification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final CloudinaryService cloudinaryService;
    private final ReviewRepository reviewRepository;

    public ProductServiceImpl(
            ProductRepository productRepository,
            CategoryRepository categoryRepository,
            CloudinaryService cloudinaryService,
            ReviewRepository reviewRepository
    ) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.cloudinaryService = cloudinaryService;
        this.reviewRepository = reviewRepository;
    }

    @Override
    public ProductResponse addProduct(ProductRequest request, User supplier) {
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + request.getCategoryId()));

        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .brand(request.getBrand())
                .price(request.getPrice())
                .stock(request.getStock())
                .imageUrl(request.getImageUrl())
                .category(category)
                .supplier(supplier)
                .build();

        Product savedProduct = productRepository.save(product);
        return mapToResponse(savedProduct);
    }

    @Override
    public ProductResponse updateProduct(Long id, ProductRequest request, User supplier) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        // Enforce ownership: Suppliers can edit only their products
        if (!product.getSupplier().getId().equals(supplier.getId())) {
            throw new AccessDeniedException("You are not authorized to update this product");
        }

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + request.getCategoryId()));

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setBrand(request.getBrand());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setImageUrl(request.getImageUrl());
        product.setCategory(category);

        Product updatedProduct = productRepository.save(product);
        return mapToResponse(updatedProduct);
    }

    @Override
    public void deleteProduct(Long id, User supplier) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        // Enforce ownership: Suppliers can delete only their products
        if (!product.getSupplier().getId().equals(supplier.getId())) {
            throw new AccessDeniedException("You are not authorized to delete this product");
        }

        productRepository.delete(product);
    }

    @Override
    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        ProductResponse response = mapToResponse(product);
        response.setRatingStats(calculateRatingStats(id));
        return response;
    }

    @Override
    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public Page<ProductResponse> searchProducts(
            String name,
            String brand,
            Long categoryId,
            Long supplierId,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Pageable pageable
    ) {
        Specification<Product> spec = Specification.where(ProductSpecification.hasName(name))
                .and(ProductSpecification.hasBrand(brand))
                .and(ProductSpecification.hasCategoryId(categoryId))
                .and(ProductSpecification.hasSupplierId(supplierId))
                .and(ProductSpecification.priceGreaterThanOrEqualTo(minPrice))
                .and(ProductSpecification.priceLessThanOrEqualTo(maxPrice));

        return productRepository.findAll(spec, pageable)
                .map(this::mapToResponse);
    }

    private ProductResponse mapToResponse(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getBrand(),
                product.getPrice(),
                product.getStock(),
                product.getImageUrl(),
                product.getCategory().getId(),
                product.getCategory().getName(),
                product.getSupplier().getId(),
                product.getSupplier().getName(),
                product.getCreatedAt()
        );
    }

    @Override
    public ProductResponse uploadProductImage(Long id, MultipartFile file, User supplier) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        // Enforce ownership
        if (!product.getSupplier().getId().equals(supplier.getId())) {
            throw new AccessDeniedException("You are not authorized to update this product");
        }

        try {
            // Delete old image if it exists on Cloudinary
            if (product.getImageUrl() != null && !product.getImageUrl().isEmpty()) {
                String oldPublicId = extractPublicId(product.getImageUrl());
                if (oldPublicId != null) {
                    cloudinaryService.deleteImage(oldPublicId);
                }
            }

            // Upload new image
            String secureUrl = cloudinaryService.uploadImage(file);
            product.setImageUrl(secureUrl);
            Product saved = productRepository.save(product);
            return mapToResponse(saved);
        } catch (IOException e) {
            throw new RuntimeException("Failed to upload product image: " + e.getMessage(), e);
        }
    }

    @Override
    public ProductResponse deleteProductImage(Long id, User supplier) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        // Enforce ownership
        if (!product.getSupplier().getId().equals(supplier.getId())) {
            throw new AccessDeniedException("You are not authorized to delete this product's image");
        }

        try {
            if (product.getImageUrl() != null && !product.getImageUrl().isEmpty()) {
                String publicId = extractPublicId(product.getImageUrl());
                if (publicId != null) {
                    cloudinaryService.deleteImage(publicId);
                }
                product.setImageUrl(null);
                Product saved = productRepository.save(product);
                return mapToResponse(saved);
            }
            return mapToResponse(product);
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete product image: " + e.getMessage(), e);
        }
    }

    private String extractPublicId(String url) {
        if (url == null || url.isEmpty()) return null;
        int uploadIndex = url.indexOf("/upload/");
        if (uploadIndex == -1) return null;
        
        String pathAfterUpload = url.substring(uploadIndex + "/upload/".length());
        
        // Remove version segment if present
        if (pathAfterUpload.matches("^v\\d+/.*")) {
            pathAfterUpload = pathAfterUpload.substring(pathAfterUpload.indexOf('/') + 1);
        }
        
        // Remove file extension
        int dotIndex = pathAfterUpload.lastIndexOf('.');
        if (dotIndex != -1) {
            pathAfterUpload = pathAfterUpload.substring(0, dotIndex);
        }
        return pathAfterUpload;
    }

    private RatingStatsResponse calculateRatingStats(Long productId) {
        Object[] summary = reviewRepository.getRatingSummaryByProductId(productId);
        long totalReviews = 0L;
        double averageRating = 0.0;

        if (summary != null && summary.length > 0) {
            Object firstElement = summary[0];
            if (firstElement instanceof Object[]) {
                Object[] rowArr = (Object[]) firstElement;
                if (rowArr.length >= 2) {
                    if (rowArr[0] instanceof Number) {
                        totalReviews = ((Number) rowArr[0]).longValue();
                    }
                    if (rowArr[1] instanceof Number) {
                        averageRating = ((Number) rowArr[1]).doubleValue();
                    }
                }
            } else if (summary.length >= 2) {
                if (summary[0] instanceof Number) {
                    totalReviews = ((Number) summary[0]).longValue();
                }
                if (summary[1] instanceof Number) {
                    averageRating = ((Number) summary[1]).doubleValue();
                }
            }
        }

        // Initialize distribution counts to 0 for 1-5 stars
        Map<Integer, Long> distribution = new HashMap<>();
        for (int i = 1; i <= 5; i++) {
            distribution.put(i, 0L);
        }

        List<Object[]> distributionResult = reviewRepository.getRatingDistributionByProductId(productId);
        if (distributionResult != null) {
            for (Object[] row : distributionResult) {
                if (row != null && row.length >= 2 && row[0] != null && row[1] != null) {
                    Integer rating = ((Number) row[0]).intValue();
                    Long count = ((Number) row[1]).longValue();
                    if (rating >= 1 && rating <= 5) {
                        distribution.put(rating, count);
                    }
                }
            }
        }

        return RatingStatsResponse.builder()
                .averageRating(averageRating)
                .totalReviews(totalReviews)
                .ratingDistribution(distribution)
                .build();
    }
}
