package com.techsupply.hub.controller;

import com.techsupply.hub.dto.*;
import com.techsupply.hub.entity.RfqStatus;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.service.RfqService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/rfqs")
public class RfqController {

    private final RfqService rfqService;

    public RfqController(RfqService rfqService) {
        this.rfqService = rfqService;
    }

    @PostMapping
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<RfqResponse> createRfq(
            @Valid @RequestBody RfqRequest request,
            @AuthenticationPrincipal User buyer
    ) {
        return new ResponseEntity<>(rfqService.createRfq(request, buyer), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<RfqResponse> updateRfq(
            @PathVariable Long id,
            @Valid @RequestBody RfqRequest request,
            @AuthenticationPrincipal User buyer
    ) {
        return ResponseEntity.ok(rfqService.updateRfq(id, request, buyer));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<Void> deleteRfq(
            @PathVariable Long id,
            @AuthenticationPrincipal User buyer
    ) {
        rfqService.deleteRfq(id, buyer);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<List<RfqResponse>> getRfqs(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(rfqService.getRfqsForUser(user));
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<List<RfqResponse>> getMyRfqs(@AuthenticationPrincipal User buyer) {
        return ResponseEntity.ok(rfqService.getLoggedInBuyerRfqs(buyer));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<RfqResponse> getRfqById(
            @PathVariable Long id,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(rfqService.getRfqById(id, user));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<RfqResponse> updateRfqStatus(
            @PathVariable Long id,
            @RequestParam RfqStatus status,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(rfqService.updateRfqStatus(id, status, user));
    }

    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<Page<RfqResponse>> searchRfqs(
            @RequestParam(required = false) RfqStatus status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir,
            @AuthenticationPrincipal User user
    ) {
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name())
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(rfqService.searchRfqs(status, startDate, endDate, categoryId, pageable, user));
    }

    @GetMapping("/dashboard/buyer")
    @PreAuthorize("hasRole('BUYER')")
    public ResponseEntity<RfqBuyerDashboardResponse> getBuyerDashboard(@AuthenticationPrincipal User buyer) {
        return ResponseEntity.ok(rfqService.getBuyerDashboard(buyer));
    }

    @GetMapping("/dashboard/supplier")
    @PreAuthorize("hasRole('SUPPLIER')")
    public ResponseEntity<RfqSupplierDashboardResponse> getSupplierDashboard(@AuthenticationPrincipal User supplier) {
        return ResponseEntity.ok(rfqService.getSupplierDashboard(supplier));
    }

    @GetMapping("/dashboard/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RfqAdminDashboardResponse> getAdminDashboard() {
        return ResponseEntity.ok(rfqService.getAdminDashboard());
    }
}

