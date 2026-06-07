package com.techsupply.hub.service;

import com.techsupply.hub.dto.AuthResponse;
import com.techsupply.hub.dto.LoginRequest;
import com.techsupply.hub.dto.RegisterRequest;

public interface UserService {
    
    AuthResponse register(RegisterRequest request);
    
    AuthResponse login(LoginRequest request);
}
