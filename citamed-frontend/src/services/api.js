import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

// Pacientes
export const registrarPaciente = (paciente) => {
  return axios.post(`${API_URL}/pacientes/registro`, paciente);
};

export const loginPaciente = (correo, password) => {
  return axios.post(`${API_URL}/pacientes/login`, { correo, password });
};

export const obtenerPacientes = () => {
  return axios.get(`${API_URL}/pacientes`);
};

export const actualizarPaciente = (id, paciente) => {
  return axios.put(`${API_URL}/pacientes/${id}`, paciente);
};

export const eliminarPaciente = (id) => {
  return axios.delete(`${API_URL}/pacientes/${id}`);
};

// Médicos
export const loginMedico = (correo, password) => {
  return axios.post(`${API_URL}/medicos/login`, { correo, password });
};

export const crearMedico = (medico) => {
  return axios.post(`${API_URL}/medicos`, medico);
};

export const obtenerMedicos = () => {
  return axios.get(`${API_URL}/medicos`);
};

export const obtenerMedicosPorEspecialidad = (especialidad) => {
  return axios.get(`${API_URL}/medicos/especialidad/${especialidad}`);
};

export const actualizarMedico = (id, medico) => {
  return axios.put(`${API_URL}/medicos/${id}`, medico);
};

export const eliminarMedico = (id) => {
  return axios.delete(`${API_URL}/medicos/${id}`);
};

// Admin
export const loginAdmin = (usuario, password) => {
  return axios.post(`${API_URL}/admin/login`, { usuario, password });
};

// Citas
export const crearCita = (cita) => {
  return axios.post(`${API_URL}/citas`, cita);
};

export const obtenerCitasPorPaciente = (pacienteId) => {
  return axios.get(`${API_URL}/citas/paciente/${pacienteId}`);
};

export const obtenerCitasPorMedico = (medicoId) => {
  return axios.get(`${API_URL}/citas/medico/${medicoId}`);
};

export const actualizarCita = (id, cita) => {
  return axios.put(`${API_URL}/citas/${id}`, cita);
};

export const eliminarCita = (id) => {
  return axios.delete(`${API_URL}/citas/${id}`);
};
