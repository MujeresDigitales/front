import api from './api';

// Servicios para el portal de pacientes - Basados en PatientPortalController.java
export const patientPortalService = {
  // Autenticación: Verificar si existe el paciente por documento
  loginPaciente: async (loginData) => {
    try {
      const response = await api.get(`/patient-portal/patient/${loginData.numeroIdentificacion}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('Paciente no encontrado en el sistema.');
      } else if (error.response?.status === 400) {
        throw new Error('Datos de entrada inválidos.');
      }
      throw new Error('Error al conectar con el servidor. Intente nuevamente.');
    }
  },

  // Obtener información del perfil completo del paciente
  getPatientProfile: async (numeroDocumento) => {
    try {
      const response = await api.get(`/patient-portal/patient/${numeroDocumento}/profile`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener perfil del paciente');
    }
  },

  // Obtener información completa del paciente
  getPatientCompleteInfo: async (numeroDocumento) => {
    try {
      const response = await api.get(`/patient-portal/patient/${numeroDocumento}/complete`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener información completa del paciente');
    }
  },

  // Obtener todas las órdenes de un paciente
  getPatientOrders: async (numeroDocumento) => {
    try {
      const response = await api.get(`/patient-portal/patient/${numeroDocumento}/orders`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener órdenes del paciente');
    }
  },

  // Buscar órdenes con filtros (número de orden, rango de fechas)
  searchPatientOrders: async (numeroDocumento, filters = {}) => {
    try {
      const params = new URLSearchParams();
      
      if (filters.orderNumber) {
        params.append('orderNumber', filters.orderNumber);
      }
      if (filters.startDate) {
        params.append('startDate', filters.startDate);
      }
      if (filters.endDate) {
        params.append('endDate', filters.endDate);
      }

      const response = await api.get(
        `/patient-portal/patient/${numeroDocumento}/orders/search?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      throw new Error('Error al buscar órdenes del paciente');
    }
  },

  // Obtener resultados de una orden específica
  getOrderResults: async (orderLegacyId) => {
    try {
      const response = await api.get(`/patient-portal/order/${orderLegacyId}/results`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener resultados de la orden');
    }
  },

  // Obtener resultados agrupados de una orden
  getOrderResultsGrouped: async (orderLegacyId) => {
    try {
      const response = await api.get(`/patient-portal/order/${orderLegacyId}/results/grouped`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener resultados agrupados de la orden');
    }
  },

  // Verificar estado del servicio
  healthCheck: async () => {
    try {
      const response = await api.get('/patient-portal/health');
      return response.data;
    } catch (error) {
      throw new Error('Error al verificar el estado del servicio');
    }
  }
};

export default patientPortalService;