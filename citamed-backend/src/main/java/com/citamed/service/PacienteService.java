package com.citamed.service;

import com.citamed.model.Paciente;
import com.citamed.repository.PacienteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class PacienteService {
    
    @Autowired
    private PacienteRepository pacienteRepository;
    
    public Paciente registrarPaciente(Paciente paciente) {
        return pacienteRepository.save(paciente);
    }
    
    public Optional<Paciente> login(String correo, String password) {
        return pacienteRepository.findByCorreoAndPassword(correo, password);
    }
    
    public List<Paciente> obtenerTodos() {
        return pacienteRepository.findAll();
    }
    
    public Optional<Paciente> obtenerPorId(Long id) {
        return pacienteRepository.findById(id);
    }
    
    public Paciente actualizar(Paciente paciente) {
        return pacienteRepository.save(paciente);
    }
    
    public void eliminar(Long id) {
        pacienteRepository.deleteById(id);
    }
    
    public boolean existeCorreo(String correo) {
        return pacienteRepository.findByCorreo(correo).isPresent();
    }
    
    public boolean existeDni(String dni) {
        return pacienteRepository.findByDni(dni).isPresent();
    }
}
