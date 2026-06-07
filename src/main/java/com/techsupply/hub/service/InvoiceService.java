package com.techsupply.hub.service;

import com.techsupply.hub.dto.InvoiceResponse;
import com.techsupply.hub.entity.User;

public interface InvoiceService {
    
    InvoiceResponse generateInvoice(Long orderId, User user);
    
    byte[] downloadInvoicePdf(Long invoiceId, User user);
    
    InvoiceResponse getInvoiceByOrderId(Long orderId, User user);
}
