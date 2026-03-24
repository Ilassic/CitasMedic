import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginPaciente, loginMedico, loginAdmin } from '../services/api';
import './Login.css';

function Login() {
  const [tipoUsuario, setTipoUsuario] = useState('paciente');
  const [formData, setFormData] = useState({
    correo: '',
    usuario: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      let response;
      
      if (tipoUsuario === 'paciente') {
        response = await loginPaciente(formData.correo, formData.password);
        localStorage.setItem('usuario', JSON.stringify(response.data.paciente));
        localStorage.setItem('tipoUsuario', 'paciente');
        navigate('/paciente/dashboard');
      } else if (tipoUsuario === 'medico') {
        response = await loginMedico(formData.correo, formData.password);
        localStorage.setItem('usuario', JSON.stringify(response.data.medico));
        localStorage.setItem('tipoUsuario', 'medico');
        navigate('/medico/dashboard');
      } else if (tipoUsuario === 'admin') {
        response = await loginAdmin(formData.usuario, formData.password);
        localStorage.setItem('usuario', JSON.stringify(response.data.admin));
        localStorage.setItem('tipoUsuario', 'admin');
        navigate('/admin/dashboard');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>CitaMed</h1>
        <h2>Sistema de Gestión de Citas Médicas</h2>
        
        <div className="tipo-usuario-selector">
          <button 
            className={tipoUsuario === 'paciente' ? 'active' : ''}
            onClick={() => setTipoUsuario('paciente')}
          >
            Paciente
          </button>
          <button 
            className={tipoUsuario === 'medico' ? 'active' : ''}
            onClick={() => setTipoUsuario('medico')}
          >
            Médico
          </button>
          <button 
            className={tipoUsuario === 'admin' ? 'active' : ''}
            onClick={() => setTipoUsuario('admin')}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {tipoUsuario === 'admin' ? (
            <div className="form-group">
              <label>Usuario:</label>
              <input
                type="text"
                name="usuario"
                value={formData.usuario}
                onChange={handleChange}
                required
              />
            </div>
          ) : (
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
          )}
          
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

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-login">Iniciar Sesión</button>
        </form>

        {tipoUsuario === 'paciente' && (
          <div className="registro-link">
            <p>¿No tienes cuenta? <span onClick={() => navigate('/registro')}>Regístrate aquí</span></p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
