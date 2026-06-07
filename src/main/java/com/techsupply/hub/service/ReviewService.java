package com.techsupply.hub.service;

import com.techsupply.hub.dto.ReviewRequest;
import com.techsupply.hub.dto.ReviewResponse;
import com.techsupply.hub.entity.User;

import java.util.List;

public interface ReviewService {
    
    ReviewResponse addReview(Long productId, ReviewRequest request, User buyer);
    
    ReviewResponse updateReview(Long id, ReviewRequest request, User buyer);
    
    void deleteReview(Long id, User buyer);
    
    List<ReviewResponse> getReviewsForProduct(Long productId);
}
