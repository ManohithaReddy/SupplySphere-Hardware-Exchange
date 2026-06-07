package com.techsupply.hub.dto;

public class RfqBuyerDashboardResponse {
    private long totalRfqs;
    private long openRfqs;
    private long closedRfqs;

    public RfqBuyerDashboardResponse() {
    }

    public RfqBuyerDashboardResponse(long totalRfqs, long openRfqs, long closedRfqs) {
        this.totalRfqs = totalRfqs;
        this.openRfqs = openRfqs;
        this.closedRfqs = closedRfqs;
    }

    public long getTotalRfqs() {
        return totalRfqs;
    }

    public void setTotalRfqs(long totalRfqs) {
        this.totalRfqs = totalRfqs;
    }

    public long getOpenRfqs() {
        return openRfqs;
    }

    public void setOpenRfqs(long openRfqs) {
        this.openRfqs = openRfqs;
    }

    public long getClosedRfqs() {
        return closedRfqs;
    }

    public void setClosedRfqs(long closedRfqs) {
        this.closedRfqs = closedRfqs;
    }
}
