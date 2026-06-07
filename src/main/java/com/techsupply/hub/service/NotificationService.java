package com.techsupply.hub.service;

import com.techsupply.hub.dto.NotificationResponse;
import com.techsupply.hub.entity.User;

import java.util.List;

public interface NotificationService {
    
    NotificationResponse createNotification(User user, String title, String message);
    
    List<NotificationResponse> getUserNotifications(User user, Boolean unreadOnly);
    
    NotificationResponse markAsRead(Long notificationId, User user);
    
    void markAllAsRead(User user);
}
