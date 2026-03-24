import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Registro from './components/Registro';
import DashboardPaciente from './components/Paciente/DashboardPaciente';
import DashboardMedico from './components/Medico/DashboardMedico';
import DashboardAdmin from './components/Admin/DashboardAdmin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/paciente/dashboard" element={<DashboardPaciente />} />
        <Route path="/medico/dashboard" element={<DashboardMedico />} />
        <Route path="/admin/dashboard" element={<DashboardAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;
