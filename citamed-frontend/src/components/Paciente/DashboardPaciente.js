import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerCitasPorPaciente } from '../../services/api';
import NuevaCita from './NuevaCita';
import MisCitas from './MisCitas';
import './DashboardPaciente.css';

function DashboardPaciente() {
  const [vistaActual, setVistaActual] = useState('inicio');
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const usuarioGuardado = JSON.parse(localStorage.getItem('usuario'));
    if (!usuarioGuardado) {
      navigate('/');
    } else {
      setUsuario(usuarioGuardado);
    }
  }, [navigate]);

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    localStorage.removeItem('tipoUsuario');
    navigate('/');
  };

  if (!usuario) return null;

  return (
    <div className="dashboard-paciente">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>CitaMed</h2>
          <p>Paciente</p>
        </div>
        
        <div className="usuario-info">
          <h3>{usuario.nombres} {usuario.apellidos}</h3>
          <p>{usuario.correo}</p>
        </div>

        <nav className="menu">
          <button 
            className={vistaActual === 'inicio' ? 'active' : ''}
            onClick={() => setVistaActual('inicio')}
          >
            📊 Inicio
          </button>
          <button 
            className={vistaActual === 'nuevaCita' ? 'active' : ''}
            onClick={() => setVistaActual('nuevaCita')}
          >
            ➕ Nueva Cita
          </button>
          <button 
            className={vistaActual === 'misCitas' ? 'active' : ''}
            onClick={() => setVistaActual('misCitas')}
          >
            📋 Mis Citas
          </button>
        </nav>

        <button className="btn-cerrar-sesion" onClick={cerrarSesion}>
          🚪 Cerrar Sesión
        </button>
      </div>

      <div className="contenido">
        {vistaActual === 'inicio' && (
          <div className="bienvenida">
            <h1>Bienvenido, {usuario.nombres}!</h1>
            <p>Gestiona tus citas médicas de manera fácil y rápida.</p>
            
            <div className="tarjetas-inicio">
              <div className="tarjeta" onClick={() => setVistaActual('nuevaCita')}>
                <h3>➕ Nueva Cita</h3>
                <p>Programa una nueva cita médica</p>
              </div>
              <div className="tarjeta" onClick={() => setVistaActual('misCitas')}>
                <h3>📋 Mis Citas</h3>
                <p>Ver y gestionar tus citas</p>
              </div>
            </div>
          </div>
        )}

        {vistaActual === 'nuevaCita' && <NuevaCita usuario={usuario} />}
        {vistaActual === 'misCitas' && <MisCitas usuario={usuario} />}
      </div>
    </div>
  );
}

export default DashboardPaciente;
