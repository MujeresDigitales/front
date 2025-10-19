import React, { useState } from 'react';
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    tipoIdentificacion: '',
    numeroIdentificacion: '',
    fechaNacimiento: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Tipos de identificación disponibles
  const tiposIdentificacion = [
    { value: '', label: 'Seleccione tipo de identificación' },
    { value: 'CC', label: 'Cédula de Ciudadanía' },
    { value: 'TI', label: 'Tarjeta de Identidad' },
    { value: 'CE', label: 'Cédula de Extranjería' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Limpiar errores cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.tipoIdentificacion) {
      newErrors.tipoIdentificacion = 'Debe seleccionar un tipo de identificación';
    }

    if (!formData.numeroIdentificacion.trim()) {
      newErrors.numeroIdentificacion = 'El número de identificación es obligatorio';
    } else if (formData.numeroIdentificacion.trim().length < 6) {
      newErrors.numeroIdentificacion = 'El número de identificación debe tener al menos 6 caracteres';
    }

    if (!formData.fechaNacimiento) {
      newErrors.fechaNacimiento = 'La fecha de nacimiento es obligatoria';
    } else {
      const fechaNac = new Date(formData.fechaNacimiento);
      const hoy = new Date();
      if (fechaNac > hoy) {
        newErrors.fechaNacimiento = 'La fecha de nacimiento no puede ser futura';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Aquí llamarías a tu servicio de autenticación
      // Por ahora simulamos una llamada exitosa
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Llamar la función onLogin del componente padre
      if (onLogin) {
        onLogin(formData);
      }
      
      console.log('Login exitoso:', formData);
    } catch (error) {
      console.error('Error en login:', error);
      setErrors({ general: 'Error al iniciar sesión. Por favor, intente nuevamente.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h2>Portal de Pacientes</h2>
            <p>Ingrese sus datos para acceder</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {errors.general && (
              <div className="error-message general-error">
                {errors.general}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="tipoIdentificacion">
                Tipo de Identificación *
              </label>
              <select
                id="tipoIdentificacion"
                name="tipoIdentificacion"
                value={formData.tipoIdentificacion}
                onChange={handleInputChange}
                className={errors.tipoIdentificacion ? 'error' : ''}
                required
              >
                {tiposIdentificacion.map(tipo => (
                  <option key={tipo.value} value={tipo.value}>
                    {tipo.label}
                  </option>
                ))}
              </select>
              {errors.tipoIdentificacion && (
                <span className="error-message">{errors.tipoIdentificacion}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="numeroIdentificacion">
                Número de Identificación *
              </label>
              <input
                type="text"
                id="numeroIdentificacion"
                name="numeroIdentificacion"
                value={formData.numeroIdentificacion}
                onChange={handleInputChange}
                className={errors.numeroIdentificacion ? 'error' : ''}
                placeholder="Ingrese su número de identificación"
                required
              />
              {errors.numeroIdentificacion && (
                <span className="error-message">{errors.numeroIdentificacion}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="fechaNacimiento">
                Fecha de Nacimiento *
              </label>
              <input
                type="date"
                id="fechaNacimiento"
                name="fechaNacimiento"
                value={formData.fechaNacimiento}
                onChange={handleInputChange}
                className={errors.fechaNacimiento ? 'error' : ''}
                required
              />
              {errors.fechaNacimiento && (
                <span className="error-message">{errors.fechaNacimiento}</span>
              )}
            </div>

            <button 
              type="submit" 
              className="login-button"
              disabled={isLoading}
            >
              {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          <div className="login-footer">
            <p>¿Problemas para acceder? Contacte con su centro médico</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;