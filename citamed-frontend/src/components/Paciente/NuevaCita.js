import React, { useState } from 'react';
import { obtenerMedicosPorEspecialidad, crearCita } from '../../services/api';

function NuevaCita({ usuario }) {
  const [paso, setPaso] = useState(1);
  const [especialidad, setEspecialidad] = useState('');
  const [medicos, setMedicos] = useState([]);
  const [medicoSeleccionado, setMedicoSeleccionado] = useState(null);
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [motivo, setMotivo] = useState('');
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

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

  const horarios = [
    '08:00', '09:00', '10:00', '11:00',
    '12:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const seleccionarEspecialidad = async (esp) => {
    setEspecialidad(esp);
    try {
      const response = await obtenerMedicosPorEspecialidad(esp);
      setMedicos(response.data);
      setPaso(2);
    } catch (error) {
      alert('Error al obtener médicos');
    }
  };

  const seleccionarMedico = (medico) => {
    setMedicoSeleccionado(medico);
    setPaso(3);
  };

  const confirmarCita = async () => {
    const citaData = {
      pacienteId: usuario.id,
      medicoId: medicoSeleccionado.id,
      especialidad: especialidad,
      fecha: fecha,
      hora: hora,
      motivo: motivo
    };

    try {
      await crearCita(citaData);
      setMostrarConfirmacion(true);
    } catch (error) {
      alert('Error al crear la cita');
    }
  };

  const reiniciar = () => {
    setPaso(1);
    setEspecialidad('');
    setMedicos([]);
    setMedicoSeleccionado(null);
    setFecha('');
    setHora('');
    setMotivo('');
    setMostrarConfirmacion(false);
  };

  if (mostrarConfirmacion) {
    return (
      <div className="confirmacion-cita">
        <div className="icono-exito">✓</div>
        <h2>¡Cita Confirmada!</h2>
        <div className="detalles-confirmacion">
          <p><strong>Especialidad:</strong> {especialidad}</p>
          <p><strong>Médico:</strong> Dr(a). {medicoSeleccionado.nombres} {medicoSeleccionado.apellidos}</p>
          <p><strong>Fecha:</strong> {fecha}</p>
          <p><strong>Hora:</strong> {hora}</p>
          {motivo && <p><strong>Motivo:</strong> {motivo}</p>}
        </div>
        <button onClick={reiniciar} className="btn-nueva-cita">
          Programar Nueva Cita
        </button>
      </div>
    );
  }

  return (
    <div className="nueva-cita">
      <h1>Nueva Cita Médica</h1>
      
      <div className="pasos-indicador">
        <div className={paso >= 1 ? 'paso activo' : 'paso'}>1. Especialidad</div>
        <div className={paso >= 2 ? 'paso activo' : 'paso'}>2. Médico</div>
        <div className={paso >= 3 ? 'paso activo' : 'paso'}>3. Fecha y Hora</div>
      </div>

      {paso === 1 && (
        <div className="seleccion-especialidad">
          <h2>Selecciona una Especialidad</h2>
          <div className="grid-especialidades">
            {especialidades.map((esp) => (
              <div 
                key={esp} 
                className="tarjeta-especialidad"
                onClick={() => seleccionarEspecialidad(esp)}
              >
                {esp}
              </div>
            ))}
          </div>
        </div>
      )}

      {paso === 2 && (
        <div className="seleccion-medico">
          <h2>Selecciona un Médico</h2>
          <button onClick={() => setPaso(1)} className="btn-volver-paso">← Volver</button>
          <div className="lista-medicos">
            {medicos.length > 0 ? (
              medicos.map((medico) => (
                <div 
                  key={medico.id} 
                  className="tarjeta-medico"
                  onClick={() => seleccionarMedico(medico)}
                >
                  <h3>Dr(a). {medico.nombres} {medico.apellidos}</h3>
                  <p>{medico.especialidad}</p>
                  <p>Horario: {medico.horarioInicio} - {medico.horarioFin}</p>
                </div>
              ))
            ) : (
              <p>No hay médicos disponibles para esta especialidad</p>
            )}
          </div>
        </div>
      )}

      {paso === 3 && (
        <div className="seleccion-fecha">
          <h2>Selecciona Fecha y Hora</h2>
          <button onClick={() => setPaso(2)} className="btn-volver-paso">← Volver</button>
          
          <div className="info-medico-seleccionado">
            <p><strong>Médico:</strong> Dr(a). {medicoSeleccionado.nombres} {medicoSeleccionado.apellidos}</p>
            <p><strong>Especialidad:</strong> {especialidad}</p>
          </div>

          <div className="formulario-fecha">
            <div className="form-group">
              <label>Fecha:</label>
              <input 
                type="date" 
                value={fecha} 
                onChange={(e) => setFecha(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group">
              <label>Hora:</label>
              <select value={hora} onChange={(e) => setHora(e.target.value)}>
                <option value="">Seleccionar hora</option>
                {horarios.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Motivo de la consulta (opcional):</label>
              <textarea 
                value={motivo} 
                onChange={(e) => setMotivo(e.target.value)}
                rows="3"
              />
            </div>

            <button 
              onClick={confirmarCita} 
              className="btn-confirmar"
              disabled={!fecha || !hora}
            >
              Confirmar Cita
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default NuevaCita;
