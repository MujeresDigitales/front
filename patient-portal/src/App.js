import React, { useState } from 'react';
import './App.css';
import LoginPage from './pages/LoginPage';
import MainLayout from './components/MainLayout';
import { patientPortalService } from './services/patientPortalService';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pacienteData, setPacienteData] = useState(null);
  const [error, setError] = useState('');

  const handleLogin = async (loginData) => {
    try {
      setError('');
      
      // Usar el endpoint real del backend para verificar el paciente
      const pacienteInfo = await patientPortalService.loginPaciente(loginData);
      
      // Agregar los datos del login al objeto del paciente
      const pacienteCompleto = {
        ...pacienteInfo,
        tipoIdentificacion: loginData.tipoIdentificacion,
        fechaNacimiento: loginData.fechaNacimiento,
        // El backend debería retornar más información del paciente
        nombreCompleto: pacienteInfo.nombres ? `${pacienteInfo.nombres} ${pacienteInfo.apellidos}` : 'Paciente',
        numeroIdentificacion: loginData.numeroIdentificacion
      };
      
      setPacienteData(pacienteCompleto);
      setIsAuthenticated(true);
      
    } catch (err) {
      setError(err.message);
      console.error('Error en login:', err);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPacienteData(null);
    setError('');
  };

  return (
    <div className="App">
      {!isAuthenticated ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <MainLayout 
          pacienteData={pacienteData} 
          onLogout={handleLogout} 
        />
      )}
      
      {error && (
        <div className="error-toast">
          {error}
        </div>
      )}
    </div>
  );
}

export default App;
