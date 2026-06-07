package com.techsupply.hub.controller;

import com.techsupply.hub.dto.ChatMessageRequest;
import com.techsupply.hub.dto.ChatMessageResponse;
import com.techsupply.hub.entity.Role;
import com.techsupply.hub.entity.User;
import com.techsupply.hub.service.NegotiationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
public class ChatController {

    private final NegotiationService negotiationService;
    private final SimpMessagingTemplate messagingTemplate;
    private final UserDetailsService userDetailsService;

    public ChatController(
            NegotiationService negotiationService,
            SimpMessagingTemplate messagingTemplate,
            UserDetailsService userDetailsService
    ) {
        this.negotiationService = negotiationService;
        this.messagingTemplate = messagingTemplate;
        this.userDetailsService = userDetailsService;
    }

    // 1. WebSocket STOMP real-time messaging
    @MessageMapping("/chat.send")
    public void sendMessage(@Payload @Valid ChatMessageRequest request, Principal principal) {
        if (principal == null) {
            return; // Reject unauthenticated websocket messages
        }

        // Load sender entity
        User sender = (User) userDetailsService.loadUserByUsername(principal.getName());

        // Save message to database
        ChatMessageResponse savedMsg = negotiationService.saveMessage(request, sender);

        // Deterministic channel: /topic/rfq/{rfqId}/negotiation/{supplierId}
        // If sender is supplier, supplierId is sender's id. Otherwise, it is receiver's id.
        Long supplierId = sender.getRole() == Role.SUPPLIER ? sender.getId() : request.getReceiverId();
        String destination = "/topic/rfq/" + request.getRfqId() + "/negotiation/" + supplierId;

        // Broadcast real-time message to all subscribers of this negotiation topic (both buyer and supplier)
        messagingTemplate.convertAndSend(destination, savedMsg);
    }

    // 2. REST API for Chat History
    @GetMapping("/api/negotiations/{rfqId}/messages")
    @PreAuthorize("hasAnyRole('BUYER', 'SUPPLIER', 'ADMIN')")
    public ResponseEntity<List<ChatMessageResponse>> getChatHistory(
            @PathVariable Long rfqId,
            @RequestParam(required = false) Long supplierId,
            @AuthenticationPrincipal User user
    ) {
        List<ChatMessageResponse> history = negotiationService.getChatHistory(rfqId, supplierId, user);
        return ResponseEntity.ok(history);
    }
}
