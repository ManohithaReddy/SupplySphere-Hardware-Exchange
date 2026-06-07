package com.techsupply.hub.service.impl;

import com.techsupply.hub.dto.ReviewRequest;
import com.techsupply.hub.dto.ReviewResponse;
import com.techsupply.hub.entity.Product;
import com.techsupply.hub.entity.Review;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.exception.ResourceNotFoundException;
import com.techsupply.hub.exception.ReviewAlreadyExistsException;
import com.techsupply.hub.repository.ProductRepository;
import com.techsupply.hub.repository.ReviewRepository;
import com.techsupply.hub.service.ReviewService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;

    public ReviewServiceImpl(ReviewRepository reviewRepository, ProductRepository productRepository) {
        this.reviewRepository = reviewRepository;
        this.productRepository = productRepository;
    }

    @Override
    @Transactional
    public ReviewResponse addReview(Long productId, ReviewRequest request, User buyer) {
        if (reviewRepository.existsByProductIdAndBuyerId(productId, buyer.getId())) {
            throw new ReviewAlreadyExistsException("You have already reviewed this product");
        }

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + productId));

        Review review = Review.builder()
                .product(product)
                .buyer(buyer)
                .rating(request.getRating())
                .comment(request.getComment())
                .build();

        Review saved = reviewRepository.save(review);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public ReviewResponse updateReview(Long id, ReviewRequest request, User buyer) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found with id: " + id));

        // Enforce ownership: Buyer can update only their own review
        if (!review.getBuyer().getId().equals(buyer.getId())) {
            throw new AccessDeniedException("You are not authorized to update this review");
        }

        review.setRating(request.getRating());
        review.setComment(request.getComment());

        Review updated = reviewRepository.save(review);
        return mapToResponse(updated);
    }

    @Override
    @Transactional
    public void deleteReview(Long id, User buyer) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found with id: " + id));

        // Enforce ownership: Buyer can delete only their own review
        if (!review.getBuyer().getId().equals(buyer.getId())) {
            throw new AccessDeniedException("You are not authorized to delete this review");
        }

        reviewRepository.delete(review);
    }

    @Override
    public List<ReviewResponse> getReviewsForProduct(Long productId) {
        // Verify product exists first
        if (!productRepository.existsById(productId)) {
            throw new ResourceNotFoundException("Product not found with id: " + productId);
        }

        return reviewRepository.findByProductIdOrderByCreatedAtDesc(productId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private ReviewResponse mapToResponse(Review review) {
        return new ReviewResponse(
                review.getId(),
                review.getProduct().getId(),
                review.getProduct().getName(),
                review.getBuyer().getId(),
                review.getBuyer().getName(),
                review.getRating(),
                review.getComment(),
                review.getCreatedAt()
        );
    }
}
