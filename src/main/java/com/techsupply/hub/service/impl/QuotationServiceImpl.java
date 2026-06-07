package com.techsupply.hub.service.impl;

import com.techsupply.hub.dto.QuotationAdminDashboardResponse;
import com.techsupply.hub.dto.QuotationBuyerDashboardResponse;
import com.techsupply.hub.dto.QuotationComparisonResponse;
import com.techsupply.hub.dto.QuotationComparisonResponse.QuotationComparisonItem;
import com.techsupply.hub.dto.QuotationRequest;
import com.techsupply.hub.dto.QuotationResponse;
import com.techsupply.hub.dto.QuotationSupplierDashboardResponse;
import com.techsupply.hub.entity.*;
import com.techsupply.hub.exception.ResourceNotFoundException;
import com.techsupply.hub.repository.QuotationRepository;
import com.techsupply.hub.repository.RfqRepository;
import com.techsupply.hub.service.NotificationService;
import com.techsupply.hub.service.QuotationService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class QuotationServiceImpl implements QuotationService {

    private final QuotationRepository quotationRepository;
    private final RfqRepository rfqRepository;
    private final NotificationService notificationService;

    public QuotationServiceImpl(
            QuotationRepository quotationRepository,
            RfqRepository rfqRepository,
            NotificationService notificationService
    ) {
        this.quotationRepository = quotationRepository;
        this.rfqRepository = rfqRepository;
        this.notificationService = notificationService;
    }

    @Override
    @Transactional
    public QuotationResponse submitQuotation(QuotationRequest request, User supplier) {
        Rfq rfq = rfqRepository.findById(request.getRfqId())
                .orElseThrow(() -> new ResourceNotFoundException("RFQ not found with id: " + request.getRfqId()));

        if (rfq.getStatus() == RfqStatus.CLOSED) {
            throw new IllegalStateException("Cannot submit quotation for a closed RFQ");
        }

        Quotation quotation = Quotation.builder()
                .rfq(rfq)
                .supplier(supplier)
                .quotedPrice(request.getQuotedPrice())
                .deliveryTime(request.getDeliveryTime())
                .message(request.getMessage())
                .status(QuotationStatus.PENDING)
                .build();

        Quotation savedQuotation = quotationRepository.save(quotation);

        // Update RFQ status to QUOTED if it was OPEN
        if (rfq.getStatus() == RfqStatus.OPEN) {
            rfq.setStatus(RfqStatus.QUOTED);
            rfqRepository.save(rfq);
        }

        // Notify Buyer
        notificationService.createNotification(
                rfq.getBuyer(),
                "Quote Received",
                "A new quotation of " + savedQuotation.getQuotedPrice() + " has been received from " + supplier.getName() + " for your RFQ #" + rfq.getId() + "."
        );

        return mapToResponse(savedQuotation);
    }

    @Override
    public List<QuotationResponse> getQuotationsForRfq(Long rfqId, User user) {
        Rfq rfq = rfqRepository.findById(rfqId)
                .orElseThrow(() -> new ResourceNotFoundException("RFQ not found with id: " + rfqId));

        List<Quotation> quotations;

        if (user.getRole() == Role.ADMIN || rfq.getBuyer().getId().equals(user.getId())) {
            // Admins and owning Buyers can view all quotations (sorted by price ascending for comparison)
            quotations = quotationRepository.findByRfqIdOrderByQuotedPriceAsc(rfqId);
        } else if (user.getRole() == Role.SUPPLIER) {
            // Suppliers can only see their own quotations for security/bidding fairness
            quotations = quotationRepository.findByRfqId(rfqId).stream()
                    .filter(q -> q.getSupplier().getId().equals(user.getId()))
                    .collect(Collectors.toList());
        } else {
            throw new AccessDeniedException("You are not authorized to view quotations for this RFQ");
        }

        return quotations.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public QuotationComparisonResponse compareQuotations(Long rfqId, User buyer) {
        Rfq rfq = rfqRepository.findById(rfqId)
                .orElseThrow(() -> new ResourceNotFoundException("RFQ not found with id: " + rfqId));

        // Only the owning buyer or an admin can compare quotations
        if (buyer.getRole() != Role.ADMIN && !rfq.getBuyer().getId().equals(buyer.getId())) {
            throw new AccessDeniedException("You are not authorized to compare quotations for this RFQ");
        }

        List<Quotation> quotations = quotationRepository.findByRfqIdOrderByQuotedPriceAsc(rfqId);

        if (quotations.isEmpty()) {
            return new QuotationComparisonResponse(
                    rfq.getId(), rfq.getTitle(), rfq.getStatus(),
                    0, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO,
                    List.of()
            );
        }

        // Compute price statistics
        BigDecimal lowestPrice = quotations.stream()
                .map(Quotation::getQuotedPrice)
                .min(Comparator.naturalOrder())
                .orElse(BigDecimal.ZERO);

        BigDecimal highestPrice = quotations.stream()
                .map(Quotation::getQuotedPrice)
                .max(Comparator.naturalOrder())
                .orElse(BigDecimal.ZERO);

        BigDecimal totalPrice = quotations.stream()
                .map(Quotation::getQuotedPrice)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal averagePrice = totalPrice.divide(
                BigDecimal.valueOf(quotations.size()), 2, RoundingMode.HALF_UP
        );

        // Find fastest delivery (lowest parsed days)
        int fastestDays = quotations.stream()
                .mapToInt(q -> parseDeliveryDays(q.getDeliveryTime()))
                .min()
                .orElse(Integer.MAX_VALUE);

        // Build ranked comparison items
        List<QuotationComparisonItem> items = quotations.stream()
                .map(q -> {
                    QuotationComparisonItem item = new QuotationComparisonItem();
                    item.setQuotationId(q.getId());
                    item.setSupplierId(q.getSupplier().getId());
                    item.setSupplierName(q.getSupplier().getName());
                    item.setQuotedPrice(q.getQuotedPrice());
                    item.setDeliveryTime(q.getDeliveryTime());
                    item.setDeliveryDays(parseDeliveryDays(q.getDeliveryTime()));
                    item.setMessage(q.getMessage());
                    item.setStatus(q.getStatus().name());
                    item.setLowestPriceFlag(q.getQuotedPrice().compareTo(lowestPrice) == 0);
                    item.setFastestDeliveryFlag(parseDeliveryDays(q.getDeliveryTime()) == fastestDays);
                    return item;
                })
                .collect(Collectors.toList());

        // Assign price rank (1-based, already sorted by price ascending)
        for (int i = 0; i < items.size(); i++) {
            items.get(i).setPriceRank(i + 1);
        }

        return new QuotationComparisonResponse(
                rfq.getId(), rfq.getTitle(), rfq.getStatus(),
                quotations.size(), lowestPrice, highestPrice, averagePrice,
                items
        );
    }

    @Override
    @Transactional
    public QuotationResponse acceptQuotation(Long quotationId, User buyer) {
        Quotation quotation = quotationRepository.findById(quotationId)
                .orElseThrow(() -> new ResourceNotFoundException("Quotation not found with id: " + quotationId));

        Rfq rfq = quotation.getRfq();

        // Check ownership of the RFQ
        if (!rfq.getBuyer().getId().equals(buyer.getId())) {
            throw new AccessDeniedException("You are not authorized to accept quotations for this RFQ");
        }

        if (rfq.getStatus() == RfqStatus.CLOSED) {
            throw new IllegalStateException("This RFQ is already closed");
        }

        if (quotation.getStatus() != QuotationStatus.PENDING) {
            throw new IllegalStateException("Only pending quotations can be accepted");
        }

        // Accept this quotation
        quotation.setStatus(QuotationStatus.ACCEPTED);
        quotationRepository.save(quotation);

        // Collect suppliers who will be rejected (for notifications) before the bulk update
        List<Quotation> pendingOthers = quotationRepository.findByRfqIdAndStatus(rfq.getId(), QuotationStatus.PENDING)
                .stream()
                .filter(q -> !q.getId().equals(quotation.getId()))
                .collect(Collectors.toList());

        // Reject all other pending quotations in a single update
        quotationRepository.rejectOtherQuotations(
                rfq.getId(), quotation.getId(),
                QuotationStatus.PENDING, QuotationStatus.REJECTED
        );

        // Update RFQ status to QUOTED (quotation has been selected)
        rfq.setStatus(RfqStatus.QUOTED);
        rfqRepository.save(rfq);

        // Notify the accepted supplier
        notificationService.createNotification(
                quotation.getSupplier(),
                "Quotation Accepted",
                "Your quotation of " + quotation.getQuotedPrice() + " for RFQ #" + rfq.getId()
                        + " (\"" + rfq.getTitle() + "\") has been accepted by " + buyer.getName() + "."
        );

        // Notify rejected suppliers
        for (Quotation rejected : pendingOthers) {
            notificationService.createNotification(
                    rejected.getSupplier(),
                    "Quotation Not Selected",
                    "Your quotation of " + rejected.getQuotedPrice() + " for RFQ #" + rfq.getId()
                            + " (\"" + rfq.getTitle() + "\") was not selected. Another quotation has been accepted."
            );
        }

        return mapToResponse(quotation);
    }

    @Override
    @Transactional
    public QuotationResponse rejectQuotation(Long quotationId, User buyer) {
        Quotation quotation = quotationRepository.findById(quotationId)
                .orElseThrow(() -> new ResourceNotFoundException("Quotation not found with id: " + quotationId));

        Rfq rfq = quotation.getRfq();

        // Check ownership of the RFQ
        if (!rfq.getBuyer().getId().equals(buyer.getId())) {
            throw new AccessDeniedException("You are not authorized to reject quotations for this RFQ");
        }

        if (quotation.getStatus() != QuotationStatus.PENDING) {
            throw new IllegalStateException("Only pending quotations can be rejected");
        }

        // Reject this quotation
        quotation.setStatus(QuotationStatus.REJECTED);
        quotationRepository.save(quotation);

        // Notify the rejected supplier
        notificationService.createNotification(
                quotation.getSupplier(),
                "Quotation Rejected",
                "Your quotation of " + quotation.getQuotedPrice() + " for RFQ #" + rfq.getId()
                        + " (\"" + rfq.getTitle() + "\") has been rejected by the buyer."
        );

        return mapToResponse(quotation);
    }

    @Override
    public QuotationResponse getQuotationById(Long id, User user) {
        Quotation quotation = quotationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Quotation not found with id: " + id));

        // Visibility check: Admin, owning Buyer, or owning Supplier can view
        boolean isAdmin = user.getRole() == Role.ADMIN;
        boolean isRfqBuyer = quotation.getRfq().getBuyer().getId().equals(user.getId());
        boolean isSupplier = quotation.getSupplier().getId().equals(user.getId());

        if (!isAdmin && !isRfqBuyer && !isSupplier) {
            throw new AccessDeniedException("You are not authorized to view this quotation");
        }

        return mapToResponse(quotation);
    }

    /**
     * Parses delivery time strings to extract an approximate number of days.
     * Supports patterns like "5 days", "2 weeks", "1 month", "3-5 days", etc.
     * Falls back to Integer.MAX_VALUE for unparseable strings.
     */
    private int parseDeliveryDays(String deliveryTime) {
        if (deliveryTime == null || deliveryTime.isBlank()) {
            return Integer.MAX_VALUE;
        }

        String lower = deliveryTime.toLowerCase().trim();

        // Try "X-Y days/weeks/months" range pattern — use the first number
        Pattern rangePattern = Pattern.compile("(\\d+)\\s*[-–]\\s*\\d+\\s*(day|week|month)");
        Matcher rangeMatcher = rangePattern.matcher(lower);
        if (rangeMatcher.find()) {
            int value = Integer.parseInt(rangeMatcher.group(1));
            String unit = rangeMatcher.group(2);
            return convertToDays(value, unit);
        }

        // Try "X days/weeks/months" simple pattern
        Pattern simplePattern = Pattern.compile("(\\d+)\\s*(day|week|month)");
        Matcher simpleMatcher = simplePattern.matcher(lower);
        if (simpleMatcher.find()) {
            int value = Integer.parseInt(simpleMatcher.group(1));
            String unit = simpleMatcher.group(2);
            return convertToDays(value, unit);
        }

        // Try bare number (assume days)
        Pattern bareNumber = Pattern.compile("^(\\d+)$");
        Matcher bareMatcher = bareNumber.matcher(lower);
        if (bareMatcher.find()) {
            return Integer.parseInt(bareMatcher.group(1));
        }

        return Integer.MAX_VALUE;
    }

    private int convertToDays(int value, String unit) {
        return switch (unit) {
            case "week" -> value * 7;
            case "month" -> value * 30;
            default -> value; // "day"
        };
    }

    private QuotationResponse mapToResponse(Quotation quotation) {
        return new QuotationResponse(
                quotation.getId(),
                quotation.getRfq().getId(),
                quotation.getSupplier().getId(),
                quotation.getSupplier().getName(),
                quotation.getQuotedPrice(),
                quotation.getDeliveryTime(),
                quotation.getMessage(),
                quotation.getStatus()
        );
    }

    // ── Dashboard Implementations ──

    @Override
    public QuotationSupplierDashboardResponse getSupplierDashboard(User supplier) {
        Long supplierId = supplier.getId();

        long total = quotationRepository.countBySupplierId(supplierId);
        long accepted = quotationRepository.countBySupplierIdAndStatus(supplierId, QuotationStatus.ACCEPTED);
        long rejected = quotationRepository.countBySupplierIdAndStatus(supplierId, QuotationStatus.REJECTED);
        long pending = quotationRepository.countBySupplierIdAndStatus(supplierId, QuotationStatus.PENDING);
        BigDecimal totalQuotedValue = quotationRepository.sumQuotedPriceBySupplierId(supplierId);
        BigDecimal acceptedValue = quotationRepository.sumQuotedPriceBySupplierIdAndStatus(supplierId, QuotationStatus.ACCEPTED);

        return new QuotationSupplierDashboardResponse(
                total, accepted, rejected, pending, totalQuotedValue, acceptedValue
        );
    }

    @Override
    public QuotationBuyerDashboardResponse getBuyerDashboard(User buyer) {
        Long buyerId = buyer.getId();

        long received = quotationRepository.countByRfqBuyerId(buyerId);
        long accepted = quotationRepository.countByRfqBuyerIdAndStatus(buyerId, QuotationStatus.ACCEPTED);
        long pending = quotationRepository.countByRfqBuyerIdAndStatus(buyerId, QuotationStatus.PENDING);
        long rejected = quotationRepository.countByRfqBuyerIdAndStatus(buyerId, QuotationStatus.REJECTED);
        BigDecimal lowestAcceptedPrice = quotationRepository.findLowestAcceptedPriceByBuyerId(buyerId);
        BigDecimal totalAcceptedValue = quotationRepository.sumAcceptedValueByBuyerId(buyerId);

        return new QuotationBuyerDashboardResponse(
                received, accepted, pending, rejected, lowestAcceptedPrice, totalAcceptedValue
        );
    }

    @Override
    public QuotationAdminDashboardResponse getAdminDashboard() {
        long total = quotationRepository.count();

        Map<QuotationStatus, Long> statusMap = new EnumMap<>(QuotationStatus.class);
        for (QuotationStatus status : QuotationStatus.values()) {
            statusMap.put(status, 0L);
        }
        List<Object[]> grouped = quotationRepository.countQuotationsGroupByStatus();
        for (Object[] row : grouped) {
            QuotationStatus status = (QuotationStatus) row[0];
            Long count = (Long) row[1];
            statusMap.put(status, count);
        }

        BigDecimal totalQuotedValue = quotationRepository.sumAllQuotedPrice();
        BigDecimal averageQuotedPrice = quotationRepository.avgQuotedPrice();

        return new QuotationAdminDashboardResponse(
                total, statusMap, totalQuotedValue, averageQuotedPrice
        );
    }
}
