package com.techsupply.hub.service;

import com.techsupply.hub.dto.ChatMessageRequest;
import com.techsupply.hub.dto.ChatMessageResponse;
import com.techsupply.hub.entity.User;

import java.util.List;

public interface NegotiationService {
    
    ChatMessageResponse saveMessage(ChatMessageRequest request, User sender);
    
    List<ChatMessageResponse> getChatHistory(Long rfqId, Long supplierId, User user);
}
