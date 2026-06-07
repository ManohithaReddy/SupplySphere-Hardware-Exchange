package com.techsupply.hub.service;

import com.techsupply.hub.dto.*;
import com.techsupply.hub.entity.RfqStatus;
import com.techsupply.hub.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;
import java.util.List;

public interface RfqService {
    
    RfqResponse createRfq(RfqRequest request, User buyer);
    
    RfqResponse getRfqById(Long id, User user);
    
    List<RfqResponse> getRfqsForUser(User user);
    
    RfqResponse updateRfqStatus(Long id, RfqStatus status, User user);

    RfqResponse updateRfq(Long id, RfqRequest request, User buyer);

    void deleteRfq(Long id, User buyer);

    List<RfqResponse> getLoggedInBuyerRfqs(User buyer);

    Page<RfqResponse> searchRfqs(RfqStatus status, LocalDateTime startDate, LocalDateTime endDate, Long categoryId, Pageable pageable, User user);

    RfqBuyerDashboardResponse getBuyerDashboard(User buyer);

    RfqSupplierDashboardResponse getSupplierDashboard(User supplier);

    RfqAdminDashboardResponse getAdminDashboard();
}

