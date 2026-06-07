package com.techsupply.hub.service.impl;

import com.techsupply.hub.dto.ChatMessageRequest;
import com.techsupply.hub.dto.ChatMessageResponse;
import com.techsupply.hub.entity.*;
import com.techsupply.hub.exception.ResourceNotFoundException;
import com.techsupply.hub.repository.NegotiationMessageRepository;
import com.techsupply.hub.repository.RfqRepository;
import com.techsupply.hub.repository.UserRepository;
import com.techsupply.hub.service.NegotiationService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NegotiationServiceImpl implements NegotiationService {

    private final NegotiationMessageRepository messageRepository;
    private final RfqRepository rfqRepository;
    private final UserRepository userRepository;

    public NegotiationServiceImpl(
            NegotiationMessageRepository messageRepository,
            RfqRepository rfqRepository,
            UserRepository userRepository
    ) {
        this.messageRepository = messageRepository;
        this.rfqRepository = rfqRepository;
        this.userRepository = userRepository;
    }

    @Override
    public ChatMessageResponse saveMessage(ChatMessageRequest request, User sender) {
        Rfq rfq = rfqRepository.findById(request.getRfqId())
                .orElseThrow(() -> new ResourceNotFoundException("RFQ not found with id: " + request.getRfqId()));

        User receiver = userRepository.findById(request.getReceiverId())
                .orElseThrow(() -> new ResourceNotFoundException("Receiver not found with id: " + request.getReceiverId()));

        // Enforce role-based chat participants rules
        if (sender.getRole() == Role.BUYER) {
            // Buyer is sending the message
            if (!rfq.getBuyer().getId().equals(sender.getId())) {
                throw new AccessDeniedException("You can only send messages for your own RFQs");
            }
            if (receiver.getRole() != Role.SUPPLIER) {
                throw new IllegalArgumentException("Buyers can only exchange negotiation messages with suppliers");
            }
        } else if (sender.getRole() == Role.SUPPLIER) {
            // Supplier is sending the message
            if (!rfq.getBuyer().getId().equals(receiver.getId())) {
                throw new IllegalArgumentException("Suppliers can only send messages to the buyer who created the RFQ");
            }
        } else {
            throw new AccessDeniedException("Admins cannot participate in negotiation chats directly");
        }

        NegotiationMessage message = NegotiationMessage.builder()
                .rfq(rfq)
                .sender(sender)
                .receiver(receiver)
                .message(request.getMessage())
                .timestamp(LocalDateTime.now())
                .build();

        NegotiationMessage savedMessage = messageRepository.save(message);
        return mapToResponse(savedMessage);
    }

    @Override
    public List<ChatMessageResponse> getChatHistory(Long rfqId, Long supplierId, User user) {
        Rfq rfq = rfqRepository.findById(rfqId)
                .orElseThrow(() -> new ResourceNotFoundException("RFQ not found with id: " + rfqId));

        Long user1Id = rfq.getBuyer().getId();
        Long user2Id;

        if (user.getRole() == Role.BUYER) {
            if (!rfq.getBuyer().getId().equals(user.getId())) {
                throw new AccessDeniedException("You can only view chat history for your own RFQs");
            }
            if (supplierId == null) {
                throw new IllegalArgumentException("Supplier ID is required to fetch chat history");
            }
            user2Id = supplierId;
        } else if (user.getRole() == Role.SUPPLIER) {
            user2Id = user.getId();
        } else if (user.getRole() == Role.ADMIN) {
            if (supplierId == null) {
                throw new IllegalArgumentException("Supplier ID is required to fetch chat history");
            }
            user2Id = supplierId;
        } else {
            throw new AccessDeniedException("Unauthorized to view chat history");
        }

        List<NegotiationMessage> messages = messageRepository.findChatHistory(rfqId, user1Id, user2Id);
        return messages.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private ChatMessageResponse mapToResponse(NegotiationMessage message) {
        return new ChatMessageResponse(
                message.getId(),
                message.getSender().getId(),
                message.getSender().getName(),
                message.getReceiver().getId(),
                message.getReceiver().getName(),
                message.getRfq().getId(),
                message.getMessage(),
                message.getTimestamp()
        );
    }
}
