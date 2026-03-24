package com.citamed.controller;

import com.citamed.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {
    
    @Autowired
    private AdminService adminService;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        Map<String, Object> response = new HashMap<>();
        String usuario = credentials.get("usuario");
        String password = credentials.get("password");
        
        return adminService.login(usuario, password)
            .map(admin -> {
                response.put("success", true);
                response.put("message", "Login exitoso");
                response.put("admin", admin);
                response.put("tipo", "ADMIN");
                return ResponseEntity.ok(response);
            })
            .orElseGet(() -> {
                response.put("success", false);
                response.put("message", "Credenciales incorrectas");
                return ResponseEntity.badRequest().body(response);
            });
    }
}
