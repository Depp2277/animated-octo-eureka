import api from './api';
import { Document, DocumentType } from '../types';

export const documentService = {
  upload: async (
    file: File,
    documentType: DocumentType,
    ids?: { contractId?: string; shipmentId?: string; invoiceId?: string },
    notes?: string
  ): Promise<Document> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);
    if (ids?.contractId) formData.append('contractId', ids.contractId);
    if (ids?.shipmentId) formData.append('shipmentId', ids.shipmentId);
    if (ids?.invoiceId) formData.append('invoiceId', ids.invoiceId);
    if (notes) formData.append('notes', notes);

    const response = await api.post('/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getByContract: async (contractId: string): Promise<Document[]> => {
    const response = await api.get(`/documents/contract/${contractId}`);
    return response.data;
  },

  getByShipment: async (shipmentId: string): Promise<Document[]> => {
    const response = await api.get(`/documents/shipment/${shipmentId}`);
    return response.data;
  },

  getByInvoice: async (invoiceId: string): Promise<Document[]> => {
    const response = await api.get(`/documents/invoice/${invoiceId}`);
    return response.data;
  },

  getById: async (id: string): Promise<Document> => {
    const response = await api.get(`/documents/${id}`);
    return response.data;
  },

  download: async (id: string): Promise<void> => {
    window.open(`/api/documents/${id}/download`, '_blank');
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/documents/${id}`);
  },
};
