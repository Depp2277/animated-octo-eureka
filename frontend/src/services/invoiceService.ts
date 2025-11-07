import api from './api';
import { Invoice, InvoiceStatus } from '../types';

export const invoiceService = {
  getAll: async (): Promise<Invoice[]> => {
    const response = await api.get('/invoices');
    return response.data;
  },

  getById: async (id: string): Promise<Invoice> => {
    const response = await api.get(`/invoices/${id}`);
    return response.data;
  },

  getByContract: async (contractId: string): Promise<Invoice[]> => {
    const response = await api.get(`/invoices/contract/${contractId}`);
    return response.data;
  },

  create: async (data: Partial<Invoice>): Promise<Invoice> => {
    const response = await api.post('/invoices', data);
    return response.data;
  },

  update: async (id: string, data: Partial<Invoice>): Promise<Invoice> => {
    const response = await api.put(`/invoices/${id}`, data);
    return response.data;
  },

  updateStatus: async (id: string, status: InvoiceStatus, dates?: { sentDate?: string; paidDate?: string }): Promise<Invoice> => {
    const response = await api.patch(`/invoices/${id}/status`, { status, ...dates });
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/invoices/${id}`);
  },
};
