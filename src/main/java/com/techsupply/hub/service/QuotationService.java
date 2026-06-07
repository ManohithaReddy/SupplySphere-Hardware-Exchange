package com.techsupply.hub.service;

import com.techsupply.hub.dto.QuotationAdminDashboardResponse;
import com.techsupply.hub.dto.QuotationBuyerDashboardResponse;
import com.techsupply.hub.dto.QuotationComparisonResponse;
import com.techsupply.hub.dto.QuotationRequest;
import com.techsupply.hub.dto.QuotationResponse;
import com.techsupply.hub.dto.QuotationSupplierDashboardResponse;
import com.techsupply.hub.entity.User;

import java.util.List;

public interface QuotationService {
    
    QuotationResponse submitQuotation(QuotationRequest request, User supplier);
    
    List<QuotationResponse> getQuotationsForRfq(Long rfqId, User user);
    
    QuotationComparisonResponse compareQuotations(Long rfqId, User buyer);
    
    QuotationResponse acceptQuotation(Long quotationId, User buyer);

    QuotationResponse rejectQuotation(Long quotationId, User buyer);
    
    QuotationResponse getQuotationById(Long id, User user);

    QuotationSupplierDashboardResponse getSupplierDashboard(User supplier);

    QuotationBuyerDashboardResponse getBuyerDashboard(User buyer);

    QuotationAdminDashboardResponse getAdminDashboard();
}
