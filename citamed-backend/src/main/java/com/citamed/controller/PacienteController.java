package com.citamed.controller;

import com.citamed.model.Paciente;
import com.citamed.service.PacienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pacientes")
@CrossOrigin(origins = "http://localhost:3000")
public class PacienteController {
    
    @Autowired
    private PacienteService pacienteService;
    
    @PostMapping("/registro")
    public ResponseEntity<?> registrar(@RequestBody Paciente paciente) {
        Map<String, Object> response = new HashMap<>();
        
        if (pacienteService.existeCorreo(paciente.getCorreo())) {
            response.put("success", false);
            response.put("message", "El correo ya está registrado");
            return ResponseEntity.badRequest().body(response);
        }
        
        if (pacienteService.existeDni(paciente.getDni())) {
            response.put("success", false);
            response.put("message", "El DNI ya está registrado");
            return ResponseEntity.badRequest().body(response);
        }
        
        Paciente nuevoPaciente = pacienteService.registrarPaciente(paciente);
        response.put("success", true);
        response.put("message", "Paciente registrado exitosamente");
        response.put("paciente", nuevoPaciente);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        Map<String, Object> response = new HashMap<>();
        String correo = credentials.get("correo");
        String password = credentials.get("password");
        
        return pacienteService.login(correo, password)
            .map(paciente -> {
                response.put("success", true);
                response.put("message", "Login exitoso");
                response.put("paciente", paciente);
                response.put("tipo", "PACIENTE");
                return ResponseEntity.ok(response);
            })
            .orElseGet(() -> {
                response.put("success", false);
                response.put("message", "Credenciales incorrectas");
                return ResponseEntity.badRequest().body(response);
            });
    }
    
    @GetMapping
    public ResponseEntity<List<Paciente>> obtenerTodos() {
        return ResponseEntity.ok(pacienteService.obtenerTodos());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable Long id) {
        return pacienteService.obtenerPorId(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @RequestBody Paciente paciente) {
        paciente.setId(id);
        return ResponseEntity.ok(pacienteService.actualizar(paciente));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        pacienteService.eliminar(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Paciente eliminado exitosamente");
        return ResponseEntity.ok(response);
    }
}
