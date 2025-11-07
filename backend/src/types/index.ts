import { ContractStatus, ShipmentStatus, InvoiceStatus, DocumentType } from '@prisma/client';

export { ContractStatus, ShipmentStatus, InvoiceStatus, DocumentType };

export interface CreateClientDTO {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  country?: string;
}

export interface CreateContractDTO {
  contractNumber: string;
  clientId: string;
  signDate: Date | string;
  deliveryDate?: Date | string;
  totalAmount?: number;
  currency?: string;
  status?: ContractStatus;
  notes?: string;
}

export interface CreateContractProductDTO {
  contractId: string;
  productName: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  description?: string;
}

export interface CreateShipmentDTO {
  contractId: string;
  shipmentNumber: string;
  shipmentDate: Date | string;
  originLocation: string;
  destination: string;
  status?: ShipmentStatus;
  notes?: string;
}

export interface CreateShipmentItemDTO {
  shipmentId: string;
  contractProductId: string;
  quantity: number;
  notes?: string;
}

export interface CreateInvoiceDTO {
  contractId: string;
  invoiceNumber: string;
  issueDate?: Date | string;
  sentDate?: Date | string;
  dueDate: Date | string;
  paidDate?: Date | string;
  amount: number;
  currency?: string;
  status?: InvoiceStatus;
  notes?: string;
}

export interface UpdateInvoiceStatusDTO {
  status: InvoiceStatus;
  sentDate?: Date | string;
  paidDate?: Date | string;
}
