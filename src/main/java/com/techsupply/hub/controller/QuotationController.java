package com.techsupply.hub.controller;

import com.techsupply.hub.dto.QuotationAdminDashboardResponse;
import com.techsupply.hub.dto.QuotationBuyerDashboardResponse;
import com.techsupply.hub.dto.QuotationComparisonResponse;
import com.techsupply.hub.dto.QuotationRequest;
import com.techsupply.hub.dto.QuotationResponse;
import com.techsupply.hub.dto.QuotationSupplierDashboardResponse;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.service.QuotationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class QuotationController {

    private final QuotationService quotationService;

    public QuotationController(QuotationService quotationService) {
        this.quotationService = quotationService;
    }

    @PostMapping("/quotations")
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<QuotationResponse> submitQuotation(
            @Valid @RequestBody QuotationRequest request,
            @AuthenticationPrincipal User supplier
    ) {
        return new ResponseEntity<>(quotationService.submitQuotation(request, supplier), HttpStatus.CREATED);
    }

    @GetMapping("/rfqs/{rfqId}/quotations")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<List<QuotationResponse>> getQuotationsForRfq(
            @PathVariable Long rfqId,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(quotationService.getQuotationsForRfq(rfqId, user));
    }

    @GetMapping("/rfqs/{rfqId}/quotations/compare")
    @PreAuthorize("hasAnyRole('BUYER', 'ADMIN')")
    public ResponseEntity<QuotationComparisonResponse> compareQuotations(
            @PathVariable Long rfqId,
            @AuthenticationPrincipal User buyer
    ) {
        return ResponseEntity.ok(quotationService.compareQuotations(rfqId, buyer));
    }

    @PostMapping("/quotations/{id}/accept")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<QuotationResponse> acceptQuotation(
            @PathVariable Long id,
            @AuthenticationPrincipal User buyer
    ) {
        return ResponseEntity.ok(quotationService.acceptQuotation(id, buyer));
    }

    @PostMapping("/quotations/{id}/reject")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<QuotationResponse> rejectQuotation(
            @PathVariable Long id,
            @AuthenticationPrincipal User buyer
    ) {
        return ResponseEntity.ok(quotationService.rejectQuotation(id, buyer));
    }

    @GetMapping("/quotations/{id}")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<QuotationResponse> getQuotationById(
            @PathVariable Long id,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(quotationService.getQuotationById(id, user));
    }

    @GetMapping("/quotations/dashboard/supplier")
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<QuotationSupplierDashboardResponse> getSupplierDashboard(
            @AuthenticationPrincipal User supplier
    ) {
        return ResponseEntity.ok(quotationService.getSupplierDashboard(supplier));
    }

    @GetMapping("/quotations/dashboard/buyer")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<QuotationBuyerDashboardResponse> getBuyerDashboard(
            @AuthenticationPrincipal User buyer
    ) {
        return ResponseEntity.ok(quotationService.getBuyerDashboard(buyer));
    }

    @GetMapping("/quotations/dashboard/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<QuotationAdminDashboardResponse> getAdminDashboard() {
        return ResponseEntity.ok(quotationService.getAdminDashboard());
    }
}
