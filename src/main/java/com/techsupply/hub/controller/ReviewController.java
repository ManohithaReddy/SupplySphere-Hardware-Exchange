package com.techsupply.hub.controller;

import com.techsupply.hub.dto.ReviewRequest;
import com.techsupply.hub.dto.ReviewResponse;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping("/products/{productId}/reviews")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ReviewResponse> addReview(
            @PathVariable Long productId,
            @Valid @RequestBody ReviewRequest request,
            @AuthenticationPrincipal User buyer
    ) {
        return new ResponseEntity<>(reviewService.addReview(productId, request, buyer), HttpStatus.CREATED);
    }

    @PutMapping("/reviews/{id}")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<ReviewResponse> updateReview(
            @PathVariable Long id,
            @Valid @RequestBody ReviewRequest request,
            @AuthenticationPrincipal User buyer
    ) {
        return ResponseEntity.ok(reviewService.updateReview(id, request, buyer));
    }

    @DeleteMapping("/reviews/{id}")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<Void> deleteReview(
            @PathVariable Long id,
            @AuthenticationPrincipal User buyer
    ) {
        reviewService.deleteReview(id, buyer);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/products/{productId}/reviews")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<List<ReviewResponse>> getReviewsForProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(reviewService.getReviewsForProduct(productId));
    }
}
