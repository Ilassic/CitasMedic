package com.citamed.service;

import com.citamed.model.Medico;
import com.citamed.repository.MedicoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class MedicoService {
    
    @Autowired
    private MedicoRepository medicoRepository;
    
    public Medico crearMedico(Medico medico) {
        return medicoRepository.save(medico);
    }
    
    public Optional<Medico> login(String correo, String password) {
        return medicoRepository.findByCorreoAndPassword(correo, password);
    }
    
    public List<Medico> obtenerTodos() {
        return medicoRepository.findAll();
    }
    
    public List<Medico> obtenerPorEspecialidad(String especialidad) {
        return medicoRepository.findByEspecialidad(especialidad);
    }
    
    public Optional<Medico> obtenerPorId(Long id) {
        return medicoRepository.findById(id);
    }
    
    public Medico actualizar(Medico medico) {
        return medicoRepository.save(medico);
    }
    
    public void eliminar(Long id) {
        medicoRepository.deleteById(id);
    }
    
    public boolean existeCorreo(String correo) {
        return medicoRepository.findByCorreo(correo).isPresent();
    }
    
    public boolean existeDni(String dni) {
        return medicoRepository.findByDni(dni).isPresent();
    }
}
