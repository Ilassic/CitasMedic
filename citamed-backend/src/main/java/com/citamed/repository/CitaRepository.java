package com.citamed.repository;

import com.citamed.model.Cita;
import com.citamed.model.Medico;
import com.citamed.model.Paciente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CitaRepository extends JpaRepository<Cita, Long> {
    List<Cita> findByPaciente(Paciente paciente);
    List<Cita> findByMedico(Medico medico);
    List<Cita> findByMedicoAndFecha(Medico medico, String fecha);
}
