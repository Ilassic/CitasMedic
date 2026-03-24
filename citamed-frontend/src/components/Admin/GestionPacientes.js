import React, { useState, useEffect } from 'react';
import { obtenerPacientes, actualizarPaciente, eliminarPaciente } from '../../services/api';

function GestionPacientes() {
  const [pacientes, setPacientes] = useState([]);
  const [pacienteEditando, setPacienteEditando] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    cargarPacientes();
  }, []);

  const cargarPacientes = async () => {
    try {
      const response = await obtenerPacientes();
      setPacientes(response.data);
    } catch (error) {
      console.error('Error al cargar pacientes:', error);
    }
  };

  const iniciarEdicion = (paciente) => {
    setPacienteEditando(paciente.id);
    setFormData({ ...paciente });
  };

  const cancelarEdicion = () => {
    setPacienteEditando(null);
    setFormData({});
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const guardarCambios = async () => {
    try {
      await actualizarPaciente(pacienteEditando, formData);
      setPacienteEditando(null);
      cargarPacientes();
      alert('Paciente actualizado exitosamente');
    } catch (error) {
      alert('Error al actualizar paciente');
    }
  };

  const eliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este paciente?')) {
      try {
        await eliminarPaciente(id);
        cargarPacientes();
        alert('Paciente eliminado exitosamente');
      } catch (error) {
        alert('Error al eliminar paciente');
      }
    }
  };

  return (
    <div className="gestion-pacientes">
      <h1>Gestión de Pacientes</h1>
      
      {pacientes.length === 0 ? (
        <div className="sin-datos">
          <p>No hay pacientes registrados</p>
        </div>
      ) : (
        <div className="tabla-container">
          <table className="tabla-datos">
            <thead>
              <tr>
                <th>DNI</th>
                <th>Nombres</th>
                <th>Apellidos</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Dirección</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pacientes.map((paciente) => (
                <tr key={paciente.id}>
                  {pacienteEditando === paciente.id ? (
                    <>
                      <td>{paciente.dni}</td>
                      <td>
                        <input
                          type="text"
                          name="nombres"
                          value={formData.nombres}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          name="apellidos"
                          value={formData.apellidos}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          type="email"
                          name="correo"
                          value={formData.correo}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          name="telefono"
                          value={formData.telefono}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          name="direccion"
                          value={formData.direccion}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <div className="botones-accion">
                          <button onClick={guardarCambios} className="btn-guardar-tabla">
                            ✓
                          </button>
                          <button onClick={cancelarEdicion} className="btn-cancelar-tabla">
                            ✕
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{paciente.dni}</td>
                      <td>{paciente.nombres}</td>
                      <td>{paciente.apellidos}</td>
                      <td>{paciente.correo}</td>
                      <td>{paciente.telefono}</td>
                      <td>{paciente.direccion}</td>
                      <td>
                        <div className="botones-accion">
                          <button 
                            onClick={() => iniciarEdicion(paciente)}
                            className="btn-editar"
                          >
                            ✏️ Editar
                          </button>
                          <button 
                            onClick={() => eliminar(paciente.id)}
                            className="btn-eliminar"
                          >
                            🗑️ Eliminar
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default GestionPacientes;
