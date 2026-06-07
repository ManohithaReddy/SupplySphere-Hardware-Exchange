package com.techsupply.hub.service.impl;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import com.techsupply.hub.dto.InvoiceResponse;
import com.techsupply.hub.entity.Invoice;
import com.techsupply.hub.entity.Order;
import com.techsupply.hub.entity.Role;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.exception.ResourceNotFoundException;
import com.techsupply.hub.repository.InvoiceRepository;
import com.techsupply.hub.repository.OrderRepository;
import com.techsupply.hub.service.InvoiceService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.File;
import java.io.FileOutputStream;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class InvoiceServiceImpl implements InvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final OrderRepository orderRepository;

    public InvoiceServiceImpl(InvoiceRepository invoiceRepository, OrderRepository orderRepository) {
        this.invoiceRepository = invoiceRepository;
        this.orderRepository = orderRepository;
    }

    @Override
    @Transactional
    public InvoiceResponse generateInvoice(Long orderId, User user) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + orderId));

        // Enforce authorization
        boolean isAdmin = user.getRole() == Role.ADMIN;
        boolean isBuyer = order.getBuyer().getId().equals(user.getId());
        boolean isSupplier = order.getSupplier().getId().equals(user.getId());

        if (!isAdmin && !isBuyer && !isSupplier) {
            throw new AccessDeniedException("You are not authorized to generate an invoice for this order");
        }

        // Return existing invoice if already generated to prevent duplication
        Optional<Invoice> existingInvoice = invoiceRepository.findByOrderId(orderId);
        if (existingInvoice.isPresent()) {
            return mapToResponse(existingInvoice.get());
        }

        // Generate details
        String invoiceNumber = "INV-" + order.getId() + "-" + System.currentTimeMillis();
        BigDecimal netAmount = order.getTotalAmount();
        BigDecimal gstRate = BigDecimal.valueOf(0.18); // 18% GST
        BigDecimal gstAmount = netAmount.multiply(gstRate);
        BigDecimal totalAmount = netAmount.add(gstAmount);

        // Generate PDF
        String directoryPath = "d:/project/invoices";
        File dir = new File(directoryPath);
        if (!dir.exists()) {
            dir.mkdirs();
        }
        String filePath = directoryPath + "/" + invoiceNumber + ".pdf";

        Document document = new Document();
        try {
            PdfWriter.getInstance(document, new FileOutputStream(filePath));
            document.open();

            // Header Section
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 22, BaseColor.DARK_GRAY);
            Paragraph title = new Paragraph("TECHSUPPLY HUB - TAX INVOICE", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            title.setSpacingAfter(20);
            document.add(title);

            // Invoice Metadata
            Font boldFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10, BaseColor.BLACK);
            Font normalFont = FontFactory.getFont(FontFactory.HELVETICA, 10, BaseColor.BLACK);

            document.add(new Paragraph("Invoice Number: " + invoiceNumber, boldFont));
            document.add(new Paragraph("Order Reference: #" + order.getId(), normalFont));
            document.add(new Paragraph("Issued Date: " + LocalDateTime.now(), normalFont));
            document.add(new Paragraph("Payment Status: PAID/CONFIRMED", boldFont));
            document.add(new Paragraph("---------------------------------------------------------------------------------------------------------------------------------"));

            // Participants Table
            PdfPTable partiesTable = new PdfPTable(2);
            partiesTable.setWidthPercentage(100);
            partiesTable.setSpacingBefore(15);
            partiesTable.setSpacingAfter(20);

            PdfPCell buyerCell = new PdfPCell(new Paragraph("BUYER\n\nCompany Name: TechSupply Buyer\nRepresentative: " + order.getBuyer().getName() + "\nEmail: " + order.getBuyer().getEmail(), normalFont));
            buyerCell.setPadding(10);
            buyerCell.setBorder(Rectangle.BOX);

            PdfPCell supplierCell = new PdfPCell(new Paragraph("SUPPLIER\n\nCompany Name: B2B Hardware Supplier\nRepresentative: " + order.getSupplier().getName() + "\nEmail: " + order.getSupplier().getEmail(), normalFont));
            supplierCell.setPadding(10);
            supplierCell.setBorder(Rectangle.BOX);

            partiesTable.addCell(buyerCell);
            partiesTable.addCell(supplierCell);
            document.add(partiesTable);

            // Financial Summary
            PdfPTable financials = new PdfPTable(2);
            financials.setWidthPercentage(55);
            financials.setHorizontalAlignment(Element.ALIGN_RIGHT);
            financials.setSpacingAfter(25);

            financials.addCell(new PdfPCell(new Paragraph("Net Value Amount:", normalFont)));
            financials.addCell(new PdfPCell(new Paragraph("$" + netAmount, normalFont)));

            financials.addCell(new PdfPCell(new Paragraph("GST Rate:", normalFont)));
            financials.addCell(new PdfPCell(new Paragraph("18.00%", normalFont)));

            financials.addCell(new PdfPCell(new Paragraph("GST Output Amount:", normalFont)));
            financials.addCell(new PdfPCell(new Paragraph("$" + gstAmount, normalFont)));

            PdfPCell totalLabel = new PdfPCell(new Paragraph("Total Invoice Value (Incl. GST):", boldFont));
            totalLabel.setBackgroundColor(BaseColor.LIGHT_GRAY);
            totalLabel.setPadding(6);

            PdfPCell totalValue = new PdfPCell(new Paragraph("$" + totalAmount, boldFont));
            totalValue.setBackgroundColor(BaseColor.LIGHT_GRAY);
            totalValue.setPadding(6);

            financials.addCell(totalLabel);
            financials.addCell(totalValue);
            document.add(financials);

            // Thank You message
            Paragraph footer = new Paragraph("Thank you for transacting with TechSupply Hub!", FontFactory.getFont(FontFactory.HELVETICA_OBLIQUE, 10, BaseColor.GRAY));
            footer.setAlignment(Element.ALIGN_CENTER);
            document.add(footer);

        } catch (Exception e) {
            throw new RuntimeException("Failed to generate PDF document: " + e.getMessage(), e);
        } finally {
            if (document.isOpen()) {
                document.close();
            }
        }

        // Save metadata to DB
        Invoice invoice = Invoice.builder()
                .order(order)
                .invoiceNumber(invoiceNumber)
                .filePath(filePath)
                .gstAmount(gstAmount)
                .totalAmount(totalAmount)
                .issuedDate(LocalDateTime.now())
                .build();

        Invoice savedInvoice = invoiceRepository.save(invoice);
        return mapToResponse(savedInvoice);
    }

    @Override
    public byte[] downloadInvoicePdf(Long invoiceId, User user) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new ResourceNotFoundException("Invoice not found with id: " + invoiceId));

        Order order = invoice.getOrder();

        // Check visibility limits
        boolean isAdmin = user.getRole() == Role.ADMIN;
        boolean isBuyer = order.getBuyer().getId().equals(user.getId());
        boolean isSupplier = order.getSupplier().getId().equals(user.getId());

        if (!isAdmin && !isBuyer && !isSupplier) {
            throw new AccessDeniedException("You are not authorized to download this invoice");
        }

        try {
            return Files.readAllBytes(Paths.get(invoice.getFilePath()));
        } catch (Exception e) {
            throw new RuntimeException("Failed to read PDF file from disk: " + e.getMessage(), e);
        }
    }

    @Override
    public InvoiceResponse getInvoiceByOrderId(Long orderId, User user) {
        Invoice invoice = invoiceRepository.findByOrderId(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Invoice not found for order id: " + orderId));

        Order order = invoice.getOrder();

        // Check visibility limits
        boolean isAdmin = user.getRole() == Role.ADMIN;
        boolean isBuyer = order.getBuyer().getId().equals(user.getId());
        boolean isSupplier = order.getSupplier().getId().equals(user.getId());

        if (!isAdmin && !isBuyer && !isSupplier) {
            throw new AccessDeniedException("You are not authorized to view this invoice details");
        }

        return mapToResponse(invoice);
    }

    private InvoiceResponse mapToResponse(Invoice invoice) {
        return new InvoiceResponse(
                invoice.getId(),
                invoice.getOrder().getId(),
                invoice.getInvoiceNumber(),
                invoice.getGstAmount(),
                invoice.getTotalAmount(),
                invoice.getIssuedDate(),
                invoice.getFilePath()
        );
    }
}
