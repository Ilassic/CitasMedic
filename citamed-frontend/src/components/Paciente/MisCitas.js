import React, { useState, useEffect } from 'react';
import { obtenerCitasPorPaciente, actualizarCita, eliminarCita } from '../../services/api';

function MisCitas({ usuario }) {
  const [citas, setCitas] = useState([]);
  const [citaEditando, setCitaEditando] = useState(null);
  const [nuevaFecha, setNuevaFecha] = useState('');
  const [nuevaHora, setNuevaHora] = useState('');

  const horarios = [
    '08:00', '09:00', '10:00', '11:00',
    '12:00', '14:00', '15:00', '16:00', '17:00'
  ];

  useEffect(() => {
    cargarCitas();
  }, []);

  const cargarCitas = async () => {
    try {
      const response = await obtenerCitasPorPaciente(usuario.id);
      setCitas(response.data);
    } catch (error) {
      console.error('Error al cargar citas:', error);
    }
  };

  const iniciarEdicion = (cita) => {
    setCitaEditando(cita.id);
    setNuevaFecha(cita.fecha);
    setNuevaHora(cita.hora);
  };

  const guardarCambios = async (citaId) => {
    try {
      await actualizarCita(citaId, {
        fecha: nuevaFecha,
        hora: nuevaHora
      });
      setCitaEditando(null);
      cargarCitas();
      alert('Cita reprogramada exitosamente');
    } catch (error) {
      alert('Error al reprogramar la cita');
    }
  };

  const cancelarCita = async (citaId) => {
    if (window.confirm('¿Estás seguro de cancelar esta cita?')) {
      try {
        await actualizarCita(citaId, { estado: 'CANCELADO' });
        cargarCitas();
        alert('Cita cancelada exitosamente');
      } catch (error) {
        alert('Error al cancelar la cita');
      }
    }
  };

  const getEstadoClase = (estado) => {
    switch(estado) {
      case 'PENDIENTE': return 'estado-pendiente';
      case 'COMPLETADO': return 'estado-completado';
      case 'CANCELADO': return 'estado-cancelado';
      default: return '';
    }
  };

  return (
    <div className="mis-citas">
      <h1>Mis Citas</h1>
      
      {citas.length === 0 ? (
        <div className="sin-citas">
          <p>No tienes citas programadas</p>
        </div>
      ) : (
        <div className="lista-citas">
          {citas.map((cita) => (
            <div key={cita.id} className="tarjeta-cita">
              <div className="cita-header">
                <h3>{cita.especialidad}</h3>
                <span className={`badge-estado ${getEstadoClase(cita.estado)}`}>
                  {cita.estado}
                </span>
              </div>

              <div className="cita-info">
                <p><strong>Médico:</strong> Dr(a). {cita.medico.nombres} {cita.medico.apellidos}</p>
                
                {citaEditando === cita.id ? (
                  <div className="editar-cita">
                    <div className="form-group-inline">
                      <label>Fecha:</label>
                      <input 
                        type="date" 
                        value={nuevaFecha}
                        onChange={(e) => setNuevaFecha(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div className="form-group-inline">
                      <label>Hora:</label>
                      <select 
                        value={nuevaHora}
                        onChange={(e) => setNuevaHora(e.target.value)}
                      >
                        {horarios.map((h) => (
                          <option key={h} value={h}>{h}</option>
                        ))}
                      </select>
                    </div>
                    <div className="botones-edicion">
                      <button 
                        onClick={() => guardarCambios(cita.id)}
                        className="btn-guardar"
                      >
                        Guardar
                      </button>
                      <button 
                        onClick={() => setCitaEditando(null)}
                        className="btn-cancelar-edicion"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p><strong>Fecha:</strong> {cita.fecha}</p>
                    <p><strong>Hora:</strong> {cita.hora}</p>
                    {cita.motivo && <p><strong>Motivo:</strong> {cita.motivo}</p>}
                  </>
                )}
              </div>

              {cita.estado === 'PENDIENTE' && citaEditando !== cita.id && (
                <div className="cita-acciones">
                  <button 
                    onClick={() => iniciarEdicion(cita)}
                    className="btn-reprogramar"
                  >
                    Reprogramar
                  </button>
                  <button 
                    onClick={() => cancelarCita(cita.id)}
                    className="btn-cancelar-cita"
                  >
                    Cancelar Cita
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MisCitas;
