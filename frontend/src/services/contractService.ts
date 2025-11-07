import api from './api';
import { Contract } from '../types';

export const contractService = {
  getAll: async (): Promise<Contract[]> => {
    const response = await api.get('/contracts');
    return response.data;
  },

  getById: async (id: string): Promise<Contract> => {
    const response = await api.get(`/contracts/${id}`);
    return response.data;
  },

  getByClient: async (clientId: string): Promise<Contract[]> => {
    const response = await api.get(`/contracts/client/${clientId}`);
    return response.data;
  },

  create: async (data: Partial<Contract>): Promise<Contract> => {
    const response = await api.post('/contracts', data);
    return response.data;
  },

  update: async (id: string, data: Partial<Contract>): Promise<Contract> => {
    const response = await api.put(`/contracts/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/contracts/${id}`);
  },
};
