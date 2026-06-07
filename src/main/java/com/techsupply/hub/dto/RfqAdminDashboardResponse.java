package com.techsupply.hub.dto;

import com.techsupply.hub.entity.RfqStatus;
import java.util.Map;

public class RfqAdminDashboardResponse {
    private long totalRfqs;
    private Map<RfqStatus, Long> rfqsByStatus;

    public RfqAdminDashboardResponse() {
    }

    public RfqAdminDashboardResponse(long totalRfqs, Map<RfqStatus, Long> rfqsByStatus) {
        this.totalRfqs = totalRfqs;
        this.rfqsByStatus = rfqsByStatus;
    }

    public long getTotalRfqs() {
        return totalRfqs;
    }

    public void setTotalRfqs(long totalRfqs) {
        this.totalRfqs = totalRfqs;
    }

    public Map<RfqStatus, Long> getRfqsByStatus() {
        return rfqsByStatus;
    }

    public void setRfqsByStatus(Map<RfqStatus, Long> rfqsByStatus) {
        this.rfqsByStatus = rfqsByStatus;
    }
}
