import React, { useState, useEffect } from 'react';
import './HomePage.css';
import { patientPortalService } from '../services/patientPortalService';

const HomePage = ({ pacienteData, onLogout, onViewResults }) => {
  const [ordenesLaboratorio, setOrdenesLaboratorio] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filtros, setFiltros] = useState({
    orderNumber: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    cargarOrdenes();
  }, []);

  useEffect(() => {
    // Recargar órdenes cuando cambien los filtros
    if (pacienteData?.numeroIdentificacion) {
      buscarOrdenesConFiltros();
    }
  }, [filtros]);

  const cargarOrdenes = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await patientPortalService.getPatientOrders(pacienteData.numeroIdentificacion);
      setOrdenesLaboratorio(response.orders || []);
    } catch (err) {
      setError(err.message);
      console.error('Error al cargar órdenes:', err);
    } finally {
      setLoading(false);
    }
  };

  const buscarOrdenesConFiltros = async () => {
    if (!pacienteData?.numeroIdentificacion) return;
    
    setLoading(true);
    setError('');
    
    try {
      // Solo buscar si hay filtros aplicados
      const hasFilters = filtros.orderNumber || filtros.startDate || filtros.endDate;
      
      if (hasFilters) {
        const response = await patientPortalService.searchPatientOrders(
          pacienteData.numeroIdentificacion, 
          filtros
        );
        setOrdenesLaboratorio(response.orders || []);
      } else {
        // Si no hay filtros, cargar todas las órdenes
        const response = await patientPortalService.getPatientOrders(pacienteData.numeroIdentificacion);
        setOrdenesLaboratorio(response.orders || []);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error al buscar órdenes:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('es-CO');
    } catch {
      return dateString; // Retornar el string original si no se puede parsear
    }
  };

  const handleSelectOrder = (orderId, isSelected) => {
    if (isSelected) {
      setSelectedOrders([...selectedOrders, orderId]);
    } else {
      setSelectedOrders(selectedOrders.filter(id => id !== orderId));
    }
  };

  const handleSelectAll = (isSelected) => {
    if (isSelected) {
      setSelectedOrders(ordenesPagina.map(orden => orden.id || orden.orderLegacyId));
    } else {
      setSelectedOrders([]);
    }
  };

  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
    setCurrentPage(1); // Resetear a página 1 cuando se cambian filtros
  };

  const handleVerResultados = async (orden) => {
    try {
      const orderLegacyId = orden.orderLegacyId || orden.id;
      // Navegar a la página de resultados
      if (onViewResults) {
        onViewResults(orderLegacyId);
      }
    } catch (err) {
      alert('Error al cargar resultados: ' + err.message);
    }
  };

  const ordenesPagina = ordenesLaboratorio.slice((currentPage - 1) * 10, currentPage * 10);
  const totalPaginas = Math.ceil(ordenesLaboratorio.length / 10);

  return (
    <div className="home-page-new">
      {/* Header con información del paciente */}
      <div className="patient-header">
        <div className="patient-icon">
          ✉️
        </div>
        <div className="patient-info">
          <h1>{pacienteData.nombreCompleto || pacienteData.numeroIdentificacion}</h1>
        </div>
        <button className="logout-button" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>

      {/* Título de la sección */}
      <div className="section-title">
        <h2>Órdenes de laboratorio</h2>
      </div>

      {/* Filtros */}
      <div className="filters-section">
        <div className="filter-group">
          <label htmlFor="orderNumber">Número de orden</label>
          <input
            type="text"
            id="orderNumber"
            value={filtros.orderNumber}
            onChange={(e) => handleFiltroChange('orderNumber', e.target.value)}
            placeholder="Buscar por número de orden"
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="rangoFecha">Rango de fecha</label>
          <div className="date-range">
            <input
              type="date"
              value={filtros.startDate}
              onChange={(e) => handleFiltroChange('startDate', e.target.value)}
              className="date-input"
              title="Fecha de inicio"
            />
            <input
              type="date"
              value={filtros.endDate}
              onChange={(e) => handleFiltroChange('endDate', e.target.value)}
              className="date-input"
              title="Fecha de fin"
            />
          </div>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
          <button onClick={cargarOrdenes} className="retry-button">
            Reintentar
          </button>
        </div>
      )}

      {/* Tabla de órdenes */}
      <div className="orders-table">
        <table>
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={selectedOrders.length === ordenesPagina.length && ordenesPagina.length > 0}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
              </th>
              <th>Fecha de la orden</th>
              <th>Documento de la orden</th>
              <th>Número de la orden</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="loading-cell">
                  <div className="loading-spinner"></div>
                  Cargando órdenes desde el servidor...
                </td>
              </tr>
            ) : ordenesPagina.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-cell">
                  {error ? 'Error al cargar órdenes' : 'No se encontraron órdenes de laboratorio'}
                </td>
              </tr>
            ) : (
              ordenesPagina.map((orden) => {
                const orderKey = orden.id || orden.orderLegacyId || Math.random();
                return (
                  <tr key={orderKey} className={selectedOrders.includes(orderKey) ? 'selected' : ''}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(orderKey)}
                        onChange={(e) => handleSelectOrder(orderKey, e.target.checked)}
                      />
                    </td>
                    <td>{formatDate(orden.orderDate || orden.fechaOrden || 'N/A')}</td>
                    <td>{orden.documentCode || orden.codigoDocumento || 'N/A'}</td>
                    <td>{orden.orderNumber || orden.numeroOrden || 'N/A'}</td>
                    <td>
                      <button 
                        className="action-button"
                        onClick={() => handleVerResultados(orden)}
                        title="Ver resultados"
                      >
                        👁️
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {totalPaginas > 1 && (
        <div className="pagination">
          <button 
            className="pagination-button"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            ‹
          </button>
          
          <span className="pagination-info">
            {currentPage}
          </span>
          
          <button 
            className="pagination-button"
            onClick={() => setCurrentPage(Math.min(totalPaginas, currentPage + 1))}
            disabled={currentPage === totalPaginas}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;