package com.techsupply.hub.controller;

import com.techsupply.hub.dto.AdminDashboardResponse;
import com.techsupply.hub.dto.BuyerDashboardResponse;
import com.techsupply.hub.dto.SupplierDashboardResponse;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/buyer")
    @PreAuthorize("hasAnyRole('BUYER', 'ADMIN')")
    public ResponseEntity<BuyerDashboardResponse> getBuyerDashboard(@AuthenticationPrincipal User buyer) {
        return ResponseEntity.ok(dashboardService.getBuyerDashboard(buyer));
    }

    @GetMapping("/supplier")
    @PreAuthorize("hasAnyRole('SUPPLIER', 'ADMIN')")
    public ResponseEntity<SupplierDashboardResponse> getSupplierDashboard(@AuthenticationPrincipal User supplier) {
        return ResponseEntity.ok(dashboardService.getSupplierDashboard(supplier));
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AdminDashboardResponse> getAdminDashboard() {
        return ResponseEntity.ok(dashboardService.getAdminDashboard());
    }
}
