package com.citamed.service;

import com.citamed.model.Cita;
import com.citamed.model.Medico;
import com.citamed.model.Paciente;
import com.citamed.repository.CitaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CitaService {
    
    @Autowired
    private CitaRepository citaRepository;
    
    public Cita crearCita(Cita cita) {
        cita.setEstado("PENDIENTE");
        return citaRepository.save(cita);
    }
    
    public List<Cita> obtenerCitasPorPaciente(Paciente paciente) {
        return citaRepository.findByPaciente(paciente);
    }
    
    public List<Cita> obtenerCitasPorMedico(Medico medico) {
        return citaRepository.findByMedico(medico);
    }
    
    public Optional<Cita> obtenerPorId(Long id) {
        return citaRepository.findById(id);
    }
    
    public Cita actualizar(Cita cita) {
        return citaRepository.save(cita);
    }
    
    public void eliminar(Long id) {
        citaRepository.deleteById(id);
    }
    
    public List<Cita> obtenerCitasPorMedicoYFecha(Medico medico, String fecha) {
        return citaRepository.findByMedicoAndFecha(medico, fecha);
    }
}
