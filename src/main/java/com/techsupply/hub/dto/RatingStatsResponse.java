package com.techsupply.hub.dto;

import java.util.Map;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RatingStatsResponse {
    private Double averageRating;
    private Long totalReviews;
    private Map<Integer, Long> ratingDistribution;

    // Explicit constructors for compatibility
    public RatingStatsResponse() {
    }

    public RatingStatsResponse(Double averageRating, Long totalReviews, Map<Integer, Long> ratingDistribution) {
        this.averageRating = averageRating;
        this.totalReviews = totalReviews;
        this.ratingDistribution = ratingDistribution;
    }

    // Explicit getters and setters
    public Double getAverageRating() {
        return averageRating;
    }

    public void setAverageRating(Double averageRating) {
        this.averageRating = averageRating;
    }

    public Long getTotalReviews() {
        return totalReviews;
    }

    public void setTotalReviews(Long totalReviews) {
        this.totalReviews = totalReviews;
    }

    public Map<Integer, Long> getRatingDistribution() {
        return ratingDistribution;
    }

    public void setRatingDistribution(Map<Integer, Long> ratingDistribution) {
        this.ratingDistribution = ratingDistribution;
    }

    // Explicit Builder
    public static RatingStatsResponseBuilder builder() {
        return new RatingStatsResponseBuilder();
    }

    public static class RatingStatsResponseBuilder {
        private Double averageRating;
        private Long totalReviews;
        private Map<Integer, Long> ratingDistribution;

        public RatingStatsResponseBuilder averageRating(Double averageRating) {
            this.averageRating = averageRating;
            return this;
        }

        public RatingStatsResponseBuilder totalReviews(Long totalReviews) {
            this.totalReviews = totalReviews;
            return this;
        }

        public RatingStatsResponseBuilder ratingDistribution(Map<Integer, Long> ratingDistribution) {
            this.ratingDistribution = ratingDistribution;
            return this;
        }

        public RatingStatsResponse build() {
            RatingStatsResponse stats = new RatingStatsResponse();
            stats.setAverageRating(averageRating);
            stats.setTotalReviews(totalReviews);
            stats.setRatingDistribution(ratingDistribution);
            return stats;
        }
    }
}
