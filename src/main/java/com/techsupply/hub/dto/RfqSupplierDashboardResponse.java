package com.techsupply.hub.dto;

public class RfqSupplierDashboardResponse {
    private long availableRfqs;
    private long respondedRfqs;

    public RfqSupplierDashboardResponse() {
    }

    public RfqSupplierDashboardResponse(long availableRfqs, long respondedRfqs) {
        this.availableRfqs = availableRfqs;
        this.respondedRfqs = respondedRfqs;
    }

    public long getAvailableRfqs() {
        return availableRfqs;
    }

    public void setAvailableRfqs(long availableRfqs) {
        this.availableRfqs = availableRfqs;
    }

    public long getRespondedRfqs() {
        return respondedRfqs;
    }

    public void setRespondedRfqs(long respondedRfqs) {
        this.respondedRfqs = respondedRfqs;
    }
}
