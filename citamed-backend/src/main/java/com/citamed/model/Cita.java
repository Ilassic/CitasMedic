package com.citamed.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "citas")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Cita {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "paciente_id", nullable = false)
    private Paciente paciente;
    
    @ManyToOne
    @JoinColumn(name = "medico_id", nullable = false)
    private Medico medico;
    
    @Column(nullable = false)
    private String fecha;
    
    @Column(nullable = false)
    private String hora;
    
    @Column(nullable = false)
    private String especialidad;
    
    @Column(nullable = false)
    private String estado; // PENDIENTE, COMPLETADO, CANCELADO
    
    private String motivo;
}
