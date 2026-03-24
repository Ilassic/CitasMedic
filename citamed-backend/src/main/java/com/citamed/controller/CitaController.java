package com.citamed.controller;

import com.citamed.model.Cita;
import com.citamed.model.Medico;
import com.citamed.model.Paciente;
import com.citamed.service.CitaService;
import com.citamed.service.MedicoService;
import com.citamed.service.PacienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/citas")
@CrossOrigin(origins = "http://localhost:3000")
public class CitaController {
    
    @Autowired
    private CitaService citaService;
    
    @Autowired
    private PacienteService pacienteService;
    
    @Autowired
    private MedicoService medicoService;
    
    @PostMapping
    public ResponseEntity<?> crear(@RequestBody Map<String, Object> citaData) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Long pacienteId = Long.valueOf(citaData.get("pacienteId").toString());
            Long medicoId = Long.valueOf(citaData.get("medicoId").toString());
            
            Paciente paciente = pacienteService.obtenerPorId(pacienteId).orElseThrow();
            Medico medico = medicoService.obtenerPorId(medicoId).orElseThrow();
            
            Cita cita = new Cita();
            cita.setPaciente(paciente);
            cita.setMedico(medico);
            cita.setFecha(citaData.get("fecha").toString());
            cita.setHora(citaData.get("hora").toString());
            cita.setEspecialidad(citaData.get("especialidad").toString());
            cita.setMotivo(citaData.getOrDefault("motivo", "").toString());
            
            Cita nuevaCita = citaService.crearCita(cita);
            response.put("success", true);
            response.put("message", "Cita creada exitosamente");
            response.put("cita", nuevaCita);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error al crear la cita: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @GetMapping("/paciente/{pacienteId}")
    public ResponseEntity<List<Cita>> obtenerPorPaciente(@PathVariable Long pacienteId) {
        Paciente paciente = pacienteService.obtenerPorId(pacienteId).orElseThrow();
        return ResponseEntity.ok(citaService.obtenerCitasPorPaciente(paciente));
    }
    
    @GetMapping("/medico/{medicoId}")
    public ResponseEntity<List<Cita>> obtenerPorMedico(@PathVariable Long medicoId) {
        Medico medico = medicoService.obtenerPorId(medicoId).orElseThrow();
        return ResponseEntity.ok(citaService.obtenerCitasPorMedico(medico));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable Long id) {
        return citaService.obtenerPorId(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @RequestBody Map<String, Object> citaData) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Cita cita = citaService.obtenerPorId(id).orElseThrow();
            
            if (citaData.containsKey("fecha")) {
                cita.setFecha(citaData.get("fecha").toString());
            }
            if (citaData.containsKey("hora")) {
                cita.setHora(citaData.get("hora").toString());
            }
            if (citaData.containsKey("estado")) {
                cita.setEstado(citaData.get("estado").toString());
            }
            if (citaData.containsKey("motivo")) {
                cita.setMotivo(citaData.get("motivo").toString());
            }
            
            Cita citaActualizada = citaService.actualizar(cita);
            response.put("success", true);
            response.put("message", "Cita actualizada exitosamente");
            response.put("cita", citaActualizada);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error al actualizar la cita: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        citaService.eliminar(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Cita eliminada exitosamente");
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/medico/{medicoId}/fecha/{fecha}")
    public ResponseEntity<List<Cita>> obtenerPorMedicoYFecha(@PathVariable Long medicoId, @PathVariable String fecha) {
        Medico medico = medicoService.obtenerPorId(medicoId).orElseThrow();
        return ResponseEntity.ok(citaService.obtenerCitasPorMedicoYFecha(medico, fecha));
    }
}
