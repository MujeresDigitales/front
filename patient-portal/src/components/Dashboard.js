import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ pacienteData, onLogout }) => {
  const [activeTab, setActiveTab] = useState('info');

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-CO');
  };

  return (
    <div className="dashboard-container">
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
                <span>{pacienteData.tipoIdentificacion}</span>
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
              <p>Aquí se mostrarán las órdenes médicas del paciente.</p>
              <p>Esta funcionalidad se implementará próximamente.</p>
            </div>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="results-section">
            <h2>Resultados de Exámenes</h2>
            <div className="placeholder-content">
              <p>Aquí se mostrarán los resultados de los exámenes.</p>
              <p>Esta funcionalidad se implementará próximamente.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;