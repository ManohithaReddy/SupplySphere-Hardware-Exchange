package com.techsupply.hub.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @GetMapping("/public")
    public Map<String, String> publicEndpoint() {
        return Map.of("message", "This is a public endpoint accessible by anyone.");
    }

    @GetMapping("/buyer")
    @PreAuthorize("hasAnyRole('BUYER', 'ADMIN')")
    public Map<String, String> buyerEndpoint() {
        return Map.of("message", "This is a secured endpoint accessible by BUYER or ADMIN roles.");
    }

    @GetMapping("/supplier")
    @PreAuthorize("hasAnyRole('SUPPLIER', 'ADMIN')")
    public Map<String, String> supplierEndpoint() {
        return Map.of("message", "This is a secured endpoint accessible by SUPPLIER or ADMIN roles.");
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, String> adminEndpoint() {
        return Map.of("message", "This is a secured endpoint accessible ONLY by ADMIN role.");
    }
}
