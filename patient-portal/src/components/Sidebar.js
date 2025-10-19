import React from 'react';
import './Sidebar.css';

const Sidebar = ({ activeSection, onSectionChange, onLogout }) => {
  const menuItems = [
    {
      id: 'home',
      label: 'Home',
      icon: '🏠',
      description: 'Órdenes de laboratorio'
    },
    {
      id: 'perfil',
      label: 'Perfil del usuario',
      icon: '👤',
      description: 'Información personal'
    }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-content">
        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onSectionChange(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              <span className="nav-arrow">›</span>
            </button>
          ))}
        </nav>
      </div>
      
      <div className="sidebar-footer">
        <button className="logout-btn" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default Sidebar;