export enum ContractStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum ShipmentStatus {
  PREPARING = 'PREPARING',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export enum InvoiceStatus {
  ISSUED = 'ISSUED',
  SENT = 'SENT',
  OVERDUE = 'OVERDUE',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED'
}

export enum DocumentType {
  CONTRACT = 'CONTRACT',
  BILL_OF_LADING = 'BILL_OF_LADING',
  INVOICE_DOC = 'INVOICE_DOC',
  CERTIFICATE = 'CERTIFICATE',
  OTHER = 'OTHER'
}

export interface Client {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  country?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Contract {
  id: string;
  contractNumber: string;
  clientId: string;
  client?: Client;
  signDate: string;
  deliveryDate?: string;
  totalAmount?: number;
  currency: string;
  status: ContractStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  products?: ContractProduct[];
  shipments?: Shipment[];
  invoices?: Invoice[];
  documents?: Document[];
}

export interface ContractProduct {
  id: string;
  contractId: string;
  contract?: Contract;
  productName: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  totalPrice: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
  shipments?: ShipmentItem[];
}

export interface Shipment {
  id: string;
  contractId: string;
  contract?: Contract;
  shipmentNumber: string;
  shipmentDate: string;
  originLocation: string;
  destination: string;
  status: ShipmentStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  items?: ShipmentItem[];
  documents?: Document[];
}

export interface ShipmentItem {
  id: string;
  shipmentId: string;
  shipment?: Shipment;
  contractProductId: string;
  contractProduct?: ContractProduct;
  quantity: number;
  notes?: string;
  createdAt: string;
}

export interface Invoice {
  id: string;
  contractId: string;
  contract?: Contract;
  invoiceNumber: string;
  issueDate: string;
  sentDate?: string;
  dueDate: string;
  paidDate?: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  documents?: Document[];
}

export interface Document {
  id: string;
  fileName: string;
  originalName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  documentType: DocumentType;
  contractId?: string;
  contract?: Contract;
  shipmentId?: string;
  shipment?: Shipment;
  invoiceId?: string;
  invoice?: Invoice;
  uploadedAt: string;
  notes?: string;
}
