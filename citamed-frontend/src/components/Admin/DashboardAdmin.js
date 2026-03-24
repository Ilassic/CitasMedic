import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GestionPacientes from './GestionPacientes';
import GestionMedicos from './GestionMedicos';
import './DashboardAdmin.css';

function DashboardAdmin() {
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
    <div className="dashboard-admin">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>CitaMed</h2>
          <p>Administrador</p>
        </div>
        
        <div className="usuario-info">
          <h3>{usuario.nombre}</h3>
          <p>{usuario.usuario}</p>
        </div>

        <nav className="menu">
          <button 
            className={vistaActual === 'inicio' ? 'active' : ''}
            onClick={() => setVistaActual('inicio')}
          >
            📊 Inicio
          </button>
          <button 
            className={vistaActual === 'pacientes' ? 'active' : ''}
            onClick={() => setVistaActual('pacientes')}
          >
            👥 Gestión de Pacientes
          </button>
          <button 
            className={vistaActual === 'medicos' ? 'active' : ''}
            onClick={() => setVistaActual('medicos')}
          >
            👨‍⚕️ Gestión de Médicos
          </button>
        </nav>

        <button className="btn-cerrar-sesion" onClick={cerrarSesion}>
          🚪 Cerrar Sesión
        </button>
      </div>

      <div className="contenido">
        {vistaActual === 'inicio' && (
          <div className="bienvenida">
            <h1>Panel de Administración</h1>
            <p>Gestiona pacientes, médicos y el sistema CitaMed.</p>
            
            <div className="tarjetas-inicio">
              <div className="tarjeta" onClick={() => setVistaActual('pacientes')}>
                <h3>👥 Pacientes</h3>
                <p>Ver, editar y eliminar pacientes</p>
              </div>
              <div className="tarjeta" onClick={() => setVistaActual('medicos')}>
                <h3>👨‍⚕️ Médicos</h3>
                <p>Crear, editar y gestionar médicos</p>
              </div>
            </div>
          </div>
        )}

        {vistaActual === 'pacientes' && <GestionPacientes />}
        {vistaActual === 'medicos' && <GestionMedicos />}
      </div>
    </div>
  );
}

export default DashboardAdmin;
