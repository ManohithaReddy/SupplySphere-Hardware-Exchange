package com.techsupply.hub.service;

import com.techsupply.hub.dto.OrderResponse;
import com.techsupply.hub.entity.OrderStatus;
import com.techsupply.hub.entity.User;

import java.util.List;

public interface OrderService {
    
    OrderResponse createOrderFromQuotation(Long quotationId, User buyer);
    
    OrderResponse updateOrderStatus(Long orderId, OrderStatus status, User user);
    
    List<OrderResponse> getOrderHistory(User user);
    
    OrderResponse getOrderById(Long orderId, User user);
}
