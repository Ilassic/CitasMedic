package com.citamed.repository;

import com.citamed.model.Medico;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface MedicoRepository extends JpaRepository<Medico, Long> {
    Optional<Medico> findByCorreoAndPassword(String correo, String password);
    List<Medico> findByEspecialidad(String especialidad);
    Optional<Medico> findByCorreo(String correo);
    Optional<Medico> findByDni(String dni);
}
