package com.techsupply.hub.service;

import com.techsupply.hub.dto.AdminDashboardResponse;
import com.techsupply.hub.dto.BuyerDashboardResponse;
import com.techsupply.hub.dto.SupplierDashboardResponse;
import com.techsupply.hub.entity.User;

public interface DashboardService {
    
    BuyerDashboardResponse getBuyerDashboard(User buyer);
    
    SupplierDashboardResponse getSupplierDashboard(User supplier);
    
    AdminDashboardResponse getAdminDashboard();
}
