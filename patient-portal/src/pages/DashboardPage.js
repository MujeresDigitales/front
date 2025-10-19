import React, { useState } from 'react';
import './DashboardPage.css';

const DashboardPage = ({ pacienteData, onLogout }) => {
  const [activeTab, setActiveTab] = useState('info');

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-CO');
  };

  const getTipoIdentificacionLabel = (tipo) => {
    const tipos = {
      'CC': 'Cédula de Ciudadanía',
      'TI': 'Tarjeta de Identidad',
      'CE': 'Cédula de Extranjería',
    };
    return tipos[tipo] || tipo;
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Portal de Pacientes</h1>
          <div className="user-info">
            <span>Bienvenido, {pacienteData.numeroIdentificacion}</span>
            <button onClick={onLogout} className="logout-button">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <nav className="dashboard-nav">
        <button 
          className={activeTab === 'info' ? 'nav-button active' : 'nav-button'}
          onClick={() => setActiveTab('info')}
        >
          Mi Información
        </button>
        <button 
          className={activeTab === 'orders' ? 'nav-button active' : 'nav-button'}
          onClick={() => setActiveTab('orders')}
        >
          Órdenes Médicas
        </button>
        <button 
          className={activeTab === 'results' ? 'nav-button active' : 'nav-button'}
          onClick={() => setActiveTab('results')}
        >
          Resultados
        </button>
      </nav>

      <main className="dashboard-content">
        {activeTab === 'info' && (
          <div className="info-section">
            <h2>Información del Paciente</h2>
            <div className="info-card">
              <div className="info-item">
                <label>Tipo de Identificación:</label>
                <span>{getTipoIdentificacionLabel(pacienteData.tipoIdentificacion)}</span>
              </div>
              <div className="info-item">
                <label>Número de Identificación:</label>
                <span>{pacienteData.numeroIdentificacion}</span>
              </div>
              <div className="info-item">
                <label>Fecha de Nacimiento:</label>
                <span>{formatDate(pacienteData.fechaNacimiento)}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="orders-section">
            <h2>Órdenes Médicas</h2>
            <div className="placeholder-content">
              <div className="placeholder-icon">📋</div>
              <h3>Próximamente</h3>
              <p>Aquí podrá consultar sus órdenes médicas.</p>
              <p>Esta funcionalidad estará disponible pronto.</p>
            </div>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="results-section">
            <h2>Resultados de Exámenes</h2>
            <div className="placeholder-content">
              <div className="placeholder-icon">🔬</div>
              <h3>Próximamente</h3>
              <p>Aquí podrá consultar los resultados de sus exámenes.</p>
              <p>Esta funcionalidad estará disponible pronto.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;