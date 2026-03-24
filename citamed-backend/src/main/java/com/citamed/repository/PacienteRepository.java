package com.citamed.repository;

import com.citamed.model.Paciente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface PacienteRepository extends JpaRepository<Paciente, Long> {
    Optional<Paciente> findByCorreoAndPassword(String correo, String password);
    Optional<Paciente> findByCorreo(String correo);
    Optional<Paciente> findByDni(String dni);
}
