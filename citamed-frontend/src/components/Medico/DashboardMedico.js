import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerCitasPorMedico, actualizarCita } from '../../services/api';
import './DashboardMedico.css';

function DashboardMedico() {
  const [citas, setCitas] = useState([]);
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const usuarioGuardado = JSON.parse(localStorage.getItem('usuario'));
    if (!usuarioGuardado) {
      navigate('/');
    } else {
      setUsuario(usuarioGuardado);
      cargarCitas(usuarioGuardado.id);
    }
  }, [navigate]);

  const cargarCitas = async (medicoId) => {
    try {
      const response = await obtenerCitasPorMedico(medicoId);
      setCitas(response.data);
    } catch (error) {
      console.error('Error al cargar citas:', error);
    }
  };

  const cambiarEstado = async (citaId, nuevoEstado) => {
    try {
      await actualizarCita(citaId, { estado: nuevoEstado });
      cargarCitas(usuario.id);
      alert(`Cita marcada como ${nuevoEstado}`);
    } catch (error) {
      alert('Error al actualizar el estado de la cita');
    }
  };

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    localStorage.removeItem('tipoUsuario');
    navigate('/');
  };

  const getEstadoClase = (estado) => {
    switch(estado) {
      case 'PENDIENTE': return 'estado-pendiente';
      case 'COMPLETADO': return 'estado-completado';
      case 'CANCELADO': return 'estado-cancelado';
      default: return '';
    }
  };

  if (!usuario) return null;

  const citasPendientes = citas.filter(c => c.estado === 'PENDIENTE').length;
  const citasCompletadas = citas.filter(c => c.estado === 'COMPLETADO').length;

  return (
    <div className="dashboard-medico">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>CitaMed</h2>
          <p>Médico</p>
        </div>
        
        <div className="usuario-info">
          <h3>Dr(a). {usuario.nombres} {usuario.apellidos}</h3>
          <p>{usuario.especialidad}</p>
          <p>{usuario.correo}</p>
        </div>

        <div className="estadisticas">
          <div className="stat-card">
            <h4>{citasPendientes}</h4>
            <p>Citas Pendientes</p>
          </div>
          <div className="stat-card">
            <h4>{citasCompletadas}</h4>
            <p>Citas Completadas</p>
          </div>
        </div>

        <button className="btn-cerrar-sesion" onClick={cerrarSesion}>
          🚪 Cerrar Sesión
        </button>
      </div>

      <div className="contenido">
        <h1>Mis Citas Programadas</h1>
        
        {citas.length === 0 ? (
          <div className="sin-citas">
            <p>No tienes citas programadas</p>
          </div>
        ) : (
          <div className="lista-citas-medico">
            {citas.map((cita) => (
              <div key={cita.id} className="tarjeta-cita-medico">
                <div className="cita-header">
                  <div>
                    <h3>{cita.paciente.nombres} {cita.paciente.apellidos}</h3>
                    <p className="fecha-hora">{cita.fecha} - {cita.hora}</p>
                  </div>
                  <span className={`badge-estado ${getEstadoClase(cita.estado)}`}>
                    {cita.estado}
                  </span>
                </div>

                <div className="cita-detalles">
                  <div className="detalle-item">
                    <strong>DNI:</strong> {cita.paciente.dni}
                  </div>
                  <div className="detalle-item">
                    <strong>Teléfono:</strong> {cita.paciente.telefono}
                  </div>
                  <div className="detalle-item">
                    <strong>Correo:</strong> {cita.paciente.correo}
                  </div>
                  {cita.motivo && (
                    <div className="detalle-item motivo">
                      <strong>Motivo:</strong> {cita.motivo}
                    </div>
                  )}
                </div>

                {cita.estado === 'PENDIENTE' && (
                  <div className="cita-acciones">
                    <button 
                      onClick={() => cambiarEstado(cita.id, 'COMPLETADO')}
                      className="btn-completar"
                    >
                      ✓ Marcar como Completado
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardMedico;
