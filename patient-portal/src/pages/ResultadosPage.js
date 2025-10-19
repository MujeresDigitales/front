import React, { useState, useEffect } from 'react';
import './ResultadosPage.css';
import { patientPortalService } from '../services/patientPortalService';

const ResultadosPage = ({ orderLegacyId, pacienteData, onBack, onLogout }) => {
  const [resultados, setResultados] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (orderLegacyId) {
      cargarResultados();
    }
  }, [orderLegacyId]);

  const cargarResultados = async () => {
    setLoading(true);
    setError('');
    try {
      // Usar el endpoint de resultados agrupados para obtener mejor estructura
      const response = await patientPortalService.getOrderResultsGrouped(orderLegacyId);
      setResultados(response);
    } catch (err) {
      console.error('Error al cargar resultados agrupados, intentando endpoint básico:', err);
      // Fallback al endpoint básico si falla el agrupado
      try {
        const basicResponse = await patientPortalService.getOrderResults(orderLegacyId);
        setResultados(basicResponse);
      } catch (basicErr) {
        setError(basicErr.message);
        console.error('Error al cargar resultados:', basicErr);
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('es-CO');
    } catch {
      return dateString || 'N/A';
    }
  };

  if (loading) {
    return (
      <div className="resultados-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Cargando resultados detallados...</p>
        </div>
      </div>
    );
  }

  if (error || !resultados) {
    return (
      <div className="resultados-page">
        <div className="error-container">
          <h3>Error al cargar resultados</h3>
          <p>{error || 'No se pudieron cargar los resultados de la orden'}</p>
          <div className="error-actions">
            <button onClick={cargarResultados} className="retry-button">
              Reintentar
            </button>
            <button onClick={onBack} className="back-button">
              Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="resultados-page">
      {/* Header */}
      <div className="results-header">
        <div className="header-icon">
          ✉️
        </div>
        <div className="header-info">
          <h1>Pag 1</h1>
        </div>
        <button className="logout-button" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>

      {/* Información del paciente */}
      <div className="patient-info-section">
        <div className="info-row">
          <div className="info-item">
            <span className="info-label">Paciente:</span>
            <span className="info-value">{pacienteData?.nombreCompleto || 'xxxxxxxxxxxx'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Identificación:</span>
            <span className="info-value">{pacienteData?.numeroIdentificacion || 'xxxxxxxxxxxx'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Sexo/Edad:</span>
            <span className="info-value">{pacienteData?.sexoBiologico || 'xxxxxxxxxxxx'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Administradora de salud:</span>
            <span className="info-value">{resultados?.eps || 'xxxxxxxxxxxx'}</span>
          </div>
        </div>
        
        <div className="info-row">
          <div className="info-item">
            <span className="info-label">Teléfono:</span>
            <span className="info-value">{pacienteData?.numeroCelular || 'xxxxxxxxxxxx'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Médico:</span>
            <span className="info-value">{resultados?.medico || 'xxxxxxxxxxxx'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Fecha orden:</span>
            <span className="info-value">{formatDate(resultados?.fechaOrden) || 'xxxxxxxxxxxx'}</span>
          </div>
        </div>
      </div>

      {/* Resultados por grupos */}
      {resultados?.grupos && resultados.grupos.length > 0 ? (
        resultados.grupos.map((grupo, index) => (
          <div key={index} className="grupo-section">
            <div className="grupo-header">
              <h2>Nombre del grupo ({grupo.nombre || 'hematología'})</h2>
              <p className="procedimiento-nombre">Nombre del procedimiento</p>
            </div>

            <div className="resultados-table">
              <table>
                <thead>
                  <tr>
                    <th>Código de la prueba</th>
                    <th>Nombre de la prueba</th>
                    <th>Resultado</th>
                    <th>Valores de Referencia</th>
                    <th>Unidad</th>
                  </tr>
                </thead>
                <tbody>
                  {grupo.procedimientos && grupo.procedimientos.length > 0 ? (
                    grupo.procedimientos.map((procedimiento, procIndex) => (
                      procedimiento.pruebas && procedimiento.pruebas.map((prueba, pruebaIndex) => (
                        <tr key={`${procIndex}-${pruebaIndex}`}>
                          <td>{prueba.codigo || 'xxxxxxxxxxxxx'}</td>
                          <td>{prueba.nombre || 'xxxxxxxxxxxxxxxx'}</td>
                          <td>{prueba.resultado || 'xxxxxxx'}</td>
                          <td>{prueba.valoresReferencia || 'xxxxxxx'}</td>
                          <td>{prueba.unidad || 'xxxxx'}</td>
                        </tr>
                      ))
                    ))
                  ) : (
                    // Datos de ejemplo si no hay procedimientos
                    Array.from({ length: 4 }, (_, i) => (
                      <tr key={i}>
                        <td>xxxxxxxxxxxxx</td>
                        <td>xxxxxxxxxxxxxxxx</td>
                        <td>xxxxxxx</td>
                        <td>xxxxxxx</td>
                        <td>xxxxx</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ))
      ) : (
        // Fallback si no hay estructura de grupos
        <div className="grupo-section">
          <div className="grupo-header">
            <h2>Nombre del grupo (hematología)</h2>
            <p className="procedimiento-nombre">Nombre del procedimiento</p>
          </div>

          <div className="resultados-table">
            <table>
              <thead>
                <tr>
                  <th>Código de la prueba</th>
                  <th>Nombre de la prueba</th>
                  <th>Resultado</th>
                  <th>Valores de Referencia</th>
                  <th>Unidad</th>
                </tr>
              </thead>
              <tbody>
                {resultados?.pruebas && resultados.pruebas.length > 0 ? (
                  resultados.pruebas.map((prueba, index) => (
                    <tr key={index}>
                      <td>{prueba.codigo || 'xxxxxxxxxxxxx'}</td>
                      <td>{prueba.nombre || 'xxxxxxxxxxxxxxxx'}</td>
                      <td>{prueba.resultado || 'xxxxxxx'}</td>
                      <td>{prueba.valoresReferencia || 'xxxxxxx'}</td>
                      <td>{prueba.unidad || 'xxxxx'}</td>
                    </tr>
                  ))
                ) : (
                  // Datos placeholder
                  Array.from({ length: 4 }, (_, i) => (
                    <tr key={i}>
                      <td>xxxxxxxxxxxxx</td>
                      <td>xxxxxxxxxxxxxxxx</td>
                      <td>xxxxxxx</td>
                      <td>xxxxxxx</td>
                      <td>xxxxx</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Footer con información adicional */}
      <div className="results-footer">
        <p>xxxxxxxxxxxxxxxxx</p>
      </div>

      {/* Botón para volver */}
      <div className="navigation-buttons">
        <button onClick={onBack} className="back-button">
          ← Volver a órdenes
        </button>
      </div>
    </div>
  );
};

export default ResultadosPage;