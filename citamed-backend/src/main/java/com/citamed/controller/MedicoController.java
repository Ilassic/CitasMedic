package com.citamed.controller;

import com.citamed.model.Medico;
import com.citamed.service.MedicoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/medicos")
@CrossOrigin(origins = "http://localhost:3000")
public class MedicoController {
    
    @Autowired
    private MedicoService medicoService;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        Map<String, Object> response = new HashMap<>();
        String correo = credentials.get("correo");
        String password = credentials.get("password");
        
        return medicoService.login(correo, password)
            .map(medico -> {
                response.put("success", true);
                response.put("message", "Login exitoso");
                response.put("medico", medico);
                response.put("tipo", "MEDICO");
                return ResponseEntity.ok(response);
            })
            .orElseGet(() -> {
                response.put("success", false);
                response.put("message", "Credenciales incorrectas");
                return ResponseEntity.badRequest().body(response);
            });
    }
    
    @PostMapping
    public ResponseEntity<?> crear(@RequestBody Medico medico) {
        Map<String, Object> response = new HashMap<>();
        
        if (medicoService.existeCorreo(medico.getCorreo())) {
            response.put("success", false);
            response.put("message", "El correo ya está registrado");
            return ResponseEntity.badRequest().body(response);
        }
        
        if (medicoService.existeDni(medico.getDni())) {
            response.put("success", false);
            response.put("message", "El DNI ya está registrado");
            return ResponseEntity.badRequest().body(response);
        }
        
        Medico nuevoMedico = medicoService.crearMedico(medico);
        response.put("success", true);
        response.put("message", "Médico creado exitosamente");
        response.put("medico", nuevoMedico);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping
    public ResponseEntity<List<Medico>> obtenerTodos() {
        return ResponseEntity.ok(medicoService.obtenerTodos());
    }
    
    @GetMapping("/especialidad/{especialidad}")
    public ResponseEntity<List<Medico>> obtenerPorEspecialidad(@PathVariable String especialidad) {
        return ResponseEntity.ok(medicoService.obtenerPorEspecialidad(especialidad));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable Long id) {
        return medicoService.obtenerPorId(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @RequestBody Medico medico) {
        medico.setId(id);
        return ResponseEntity.ok(medicoService.actualizar(medico));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        medicoService.eliminar(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Médico eliminado exitosamente");
        return ResponseEntity.ok(response);
    }
}
