import React, { useState, useEffect } from 'react';
import { obtenerMedicos, crearMedico, actualizarMedico, eliminarMedico } from '../../services/api';

function GestionMedicos() {
  const [medicos, setMedicos] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [medicoEditando, setMedicoEditando] = useState(null);
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    dni: '',
    correo: '',
    especialidad: '',
    password: '',
    horarioInicio: '',
    horarioFin: ''
  });

  const especialidades = [
    'Cardiología',
    'Pediatría',
    'Dermatología',
    'Ginecología',
    'Traumatología',
    'Neurología',
    'Oftalmología',
    'Psiquiatría'
  ];

  useEffect(() => {
    cargarMedicos();
  }, []);

  const cargarMedicos = async () => {
    try {
      const response = await obtenerMedicos();
      setMedicos(response.data);
    } catch (error) {
      console.error('Error al cargar médicos:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const nuevoMedico = () => {
    setFormData({
      nombres: '',
      apellidos: '',
      dni: '',
      correo: '',
      especialidad: '',
      password: '',
      horarioInicio: '',
      horarioFin: ''
    });
    setMedicoEditando(null);
    setMostrarFormulario(true);
  };

  const guardar = async () => {
    try {
      if (medicoEditando) {
        await actualizarMedico(medicoEditando, formData);
        alert('Médico actualizado exitosamente');
      } else {
        await crearMedico(formData);
        alert('Médico creado exitosamente');
      }
      setMostrarFormulario(false);
      setMedicoEditando(null);
      cargarMedicos();
    } catch (error) {
      alert(error.response?.data?.message || 'Error al guardar médico');
    }
  };

  const editar = (medico) => {
    setFormData({ ...medico });
    setMedicoEditando(medico.id);
    setMostrarFormulario(true);
  };

  const eliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este médico?')) {
      try {
        await eliminarMedico(id);
        cargarMedicos();
        alert('Médico eliminado exitosamente');
      } catch (error) {
        alert('Error al eliminar médico');
      }
    }
  };

  return (
    <div className="gestion-medicos">
      <div className="header-gestion">
        <h1>Gestión de Médicos</h1>
        <button onClick={nuevoMedico} className="btn-nuevo">
          ➕ Nuevo Médico
        </button>
      </div>

      {mostrarFormulario && (
        <div className="modal-overlay">
          <div className="modal-form">
            <h2>{medicoEditando ? 'Editar Médico' : 'Nuevo Médico'}</h2>
            
            <div className="form-grid">
              <div className="form-group">
                <label>Nombres:</label>
                <input
                  type="text"
                  name="nombres"
                  value={formData.nombres}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Apellidos:</label>
                <input
                  type="text"
                  name="apellidos"
                  value={formData.apellidos}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>DNI:</label>
                <input
                  type="text"
                  name="dni"
                  value={formData.dni}
                  onChange={handleChange}
                  maxLength="8"
                  required
                />
              </div>

              <div className="form-group">
                <label>Correo:</label>
                <input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Especialidad:</label>
                <select
                  name="especialidad"
                  value={formData.especialidad}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleccionar...</option>
                  {especialidades.map((esp) => (
                    <option key={esp} value={esp}>{esp}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Contraseña:</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Horario Inicio:</label>
                <input
                  type="time"
                  name="horarioInicio"
                  value={formData.horarioInicio}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Horario Fin:</label>
                <input
                  type="time"
                  name="horarioFin"
                  value={formData.horarioFin}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="botones-modal">
              <button onClick={guardar} className="btn-guardar-modal">
                Guardar
              </button>
              <button 
                onClick={() => setMostrarFormulario(false)} 
                className="btn-cancelar-modal"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {medicos.length === 0 ? (
        <div className="sin-datos">
          <p>No hay médicos registrados</p>
        </div>
      ) : (
        <div className="tabla-container">
          <table className="tabla-datos">
            <thead>
              <tr>
                <th>DNI</th>
                <th>Nombres</th>
                <th>Apellidos</th>
                <th>Especialidad</th>
                <th>Correo</th>
                <th>Horario</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {medicos.map((medico) => (
                <tr key={medico.id}>
                  <td>{medico.dni}</td>
                  <td>{medico.nombres}</td>
                  <td>{medico.apellidos}</td>
                  <td>{medico.especialidad}</td>
                  <td>{medico.correo}</td>
                  <td>{medico.horarioInicio} - {medico.horarioFin}</td>
                  <td>
                    <div className="botones-accion">
                      <button 
                        onClick={() => editar(medico)}
                        className="btn-editar"
                      >
                        ✏️ Editar
                      </button>
                      <button 
                        onClick={() => eliminar(medico.id)}
                        className="btn-eliminar"
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default GestionMedicos;
