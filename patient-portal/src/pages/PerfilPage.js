import React, { useState, useEffect } from 'react';
import './PerfilPage.css';
import { patientPortalService } from '../services/patientPortalService';

const PerfilPage = ({ pacienteData }) => {
  const [perfilCompleto, setPerfilCompleto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    cargarPerfilCompleto();
  }, []);

  const cargarPerfilCompleto = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await patientPortalService.getPatientProfile(pacienteData.numeroIdentificacion);
      setPerfilCompleto(response);
    } catch (err) {
      setError(err.message);
      console.error('Error al cargar perfil:', err);
      // Usar datos básicos si falla la carga del perfil completo
      setPerfilCompleto(pacienteData);
    } finally {
      setLoading(false);
    }
  };

  const getTipoIdentificacionLabel = (tipo) => {
    const tipos = {
      'CC': 'Cédula de Ciudadanía',
      'TI': 'Tarjeta de Identidad',
      'CE': 'Cédula de Extranjería',
      'PP': 'Pasaporte',
      'RC': 'Registro Civil',
      'MS': 'Menor sin Identificación'
    };
    return tipos[tipo] || tipo;
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('es-CO');
    } catch {
      return dateString || 'No especificada';
    }
  };

  if (loading) {
    return (
      <div className="perfil-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Cargando perfil del paciente...</p>
        </div>
      </div>
    );
  }

  if (error && !perfilCompleto) {
    return (
      <div className="perfil-page">
        <div className="error-container">
          <h3>Error al cargar el perfil</h3>
          <p>{error}</p>
          <button onClick={cargarPerfilCompleto} className="retry-button">
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  const profileFields = [
    {
      id: 'tipoIdentificacion',
      label: 'TIPO DE IDENTIFICACIÓN',
      value: getTipoIdentificacionLabel(perfilCompleto?.tipoIdentificacion || pacienteData?.tipoIdentificacion),
      icon: '📋'
    },
    {
      id: 'numeroIdentificacion',
      label: 'NÚMERO DE IDENTIFICACIÓN',
      value: perfilCompleto?.numeroIdentificacion || pacienteData?.numeroIdentificacion || 'No especificado',
      icon: '🆔'
    },
    {
      id: 'nombreCompleto',
      label: 'NOMBRE COMPLETO',
      value: perfilCompleto?.nombreCompleto || 
             (perfilCompleto?.nombres && perfilCompleto?.apellidos ? 
              `${perfilCompleto.nombres} ${perfilCompleto.apellidos}` : 
              pacienteData?.nombreCompleto || 'No especificado'),
      icon: '👤'
    },
    {
      id: 'fechaNacimiento',
      label: 'FECHA DE NACIMIENTO',
      value: formatDate(perfilCompleto?.fechaNacimiento || pacienteData?.fechaNacimiento),
      icon: '📅'
    },
    {
      id: 'sexoBiologico',
      label: 'SEXO BIOLÓGICO',
      value: perfilCompleto?.sexoBiologico || perfilCompleto?.sexo || 'No especificado',
      icon: '👥'
    },
    {
      id: 'direccionResidencia',
      label: 'DIRECCIÓN DE RESIDENCIA',
      value: perfilCompleto?.direccionResidencia || perfilCompleto?.direccion || 'No especificada',
      icon: '🏠'
    },
    {
      id: 'numeroCelular',
      label: 'NÚMERO DE CELULAR',
      value: perfilCompleto?.numeroCelular || perfilCompleto?.telefono || 'No especificado',
      icon: '📱'
    },
    {
      id: 'correoElectronico',
      label: 'CORREO ELECTRÓNICO',
      value: perfilCompleto?.correoElectronico || perfilCompleto?.email || 'No especificado',
      icon: '📧'
    }
  ];

  return (
    <div className="perfil-page">
      <div className="perfil-header">
        <div className="welcome-card">
          <div className="welcome-icon">
            ✉️
          </div>
          <div className="welcome-content">
            <h1>Perfil del Paciente</h1>
            <p>Información personal registrada en el sistema</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="warning-message">
          <p>⚠️ Algunos datos pueden no estar actualizados: {error}</p>
        </div>
      )}

      <div className="perfil-grid">
        {profileFields.map((field, index) => (
          <div key={field.id} className="perfil-card">
            <div className="card-header">
              <span className="card-icon">{field.icon}</span>
              <h3 className="card-title">{field.label}</h3>
            </div>
            <div className="card-content">
              <p className="card-value">{field.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerfilPage;