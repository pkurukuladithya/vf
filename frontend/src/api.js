import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_URL,
});

export const reportService = {
  getReports: async () => {
    const response = await api.get('/reports');
    return response.data;
  },
  getReport: async (id) => {
    const response = await api.get(`/reports/${id}`);
    return response.data;
  },
  createReport: async (data) => {
    const response = await api.post('/reports', data);
    return response.data;
  },
  updateReport: async (id, data) => {
    const response = await api.put(`/reports/${id}`, data);
    return response.data;
  },
  deleteReport: async (id) => {
    const response = await api.delete(`/reports/${id}`);
    return response.data;
  },
  approveReport: async (id) => {
    const response = await api.post(`/reports/${id}/approve`);
    return response.data;
  },
  downloadPdf: async (id) => {
    const response = await api.get(`/reports/${id}/pdf`, {
      responseType: 'blob',
    });
    return response;
  },
  sendEmail: async (id, email) => {
    const response = await api.post(`/reports/${id}/email`, { email });
    return response.data;
  }
};
