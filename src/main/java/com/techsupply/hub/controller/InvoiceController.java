package com.techsupply.hub.controller;

import com.techsupply.hub.dto.InvoiceResponse;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.service.InvoiceService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {

    private final InvoiceService invoiceService;

    public InvoiceController(InvoiceService invoiceService) {
        this.invoiceService = invoiceService;
    }

    @PostMapping("/generate")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<InvoiceResponse> generateInvoice(
            @RequestParam Long orderId,
            @AuthenticationPrincipal User user
    ) {
        return new ResponseEntity<>(invoiceService.generateInvoice(orderId, user), HttpStatus.CREATED);
    }

    @GetMapping("/{id}/download")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<byte[]> downloadInvoicePdf(
            @PathVariable Long id,
            @AuthenticationPrincipal User user
    ) {
        byte[] pdfContents = invoiceService.downloadInvoicePdf(id, user);
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDispositionFormData("attachment", "Invoice-" + id + ".pdf");
        headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
        
        return new ResponseEntity<>(pdfContents, headers, HttpStatus.OK);
    }

    @GetMapping("/order/{orderId}")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<InvoiceResponse> getInvoiceByOrderId(
            @PathVariable Long orderId,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(invoiceService.getInvoiceByOrderId(orderId, user));
    }
}
