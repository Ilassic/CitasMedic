package com.citamed.service;

import com.citamed.model.Admin;
import com.citamed.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AdminService {
    
    @Autowired
    private AdminRepository adminRepository;
    
    public Optional<Admin> login(String usuario, String password) {
        return adminRepository.findByUsuarioAndPassword(usuario, password);
    }
    
    public Admin crearAdmin(Admin admin) {
        return adminRepository.save(admin);
    }
}
