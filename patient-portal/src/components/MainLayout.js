import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import HomePage from '../pages/HomePage';
import PerfilPage from '../pages/PerfilPage';
import ResultadosPage from '../pages/ResultadosPage';
import './MainLayout.css';

const MainLayout = ({ pacienteData, onLogout }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const handleSectionChange = (section, orderId = null) => {
    setActiveSection(section);
    if (orderId) {
      setSelectedOrderId(orderId);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage 
          pacienteData={pacienteData} 
          onLogout={onLogout}
          onViewResults={(orderId) => handleSectionChange('resultados', orderId)}
        />;
      case 'perfil':
        return <PerfilPage pacienteData={pacienteData} />;
      case 'resultados':
        return <ResultadosPage 
          orderId={selectedOrderId}
          pacienteData={pacienteData}
          onBack={() => handleSectionChange('home')}
        />;
      default:
        return <HomePage 
          pacienteData={pacienteData} 
          onLogout={onLogout}
          onViewResults={(orderId) => handleSectionChange('resultados', orderId)}
        />;
    }
  };

  return (
    <div className="main-layout">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        onLogout={onLogout}
      />
      <div className="main-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default MainLayout;