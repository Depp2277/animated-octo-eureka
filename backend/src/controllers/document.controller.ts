import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { DocumentType } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

export const uploadDocument = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { documentType, contractId, shipmentId, invoiceId, notes } = req.body;

    const document = await prisma.document.create({
      data: {
        fileName: req.file.filename,
        originalName: req.file.originalname,
        filePath: req.file.path,
        fileSize: req.file.size,
        mimeType: req.file.mimetype,
        documentType: documentType as DocumentType,
        contractId: contractId || undefined,
        shipmentId: shipmentId || undefined,
        invoiceId: invoiceId || undefined,
        notes: notes || undefined
      }
    });

    res.status(201).json(document);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to upload document', message: error.message });
  }
};

export const getDocumentsByContract = async (req: Request, res: Response) => {
  try {
    const { contractId } = req.params;
    const documents = await prisma.document.findMany({
      where: { contractId },
      orderBy: {
        uploadedAt: 'desc'
      }
    });
    res.json(documents);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch documents', message: error.message });
  }
};

export const getDocumentsByShipment = async (req: Request, res: Response) => {
  try {
    const { shipmentId } = req.params;
    const documents = await prisma.document.findMany({
      where: { shipmentId },
      orderBy: {
        uploadedAt: 'desc'
      }
    });
    res.json(documents);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch documents', message: error.message });
  }
};

export const getDocumentsByInvoice = async (req: Request, res: Response) => {
  try {
    const { invoiceId } = req.params;
    const documents = await prisma.document.findMany({
      where: { invoiceId },
      orderBy: {
        uploadedAt: 'desc'
      }
    });
    res.json(documents);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch documents', message: error.message });
  }
};

export const getDocumentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const document = await prisma.document.findUnique({
      where: { id },
      include: {
        contract: true,
        shipment: true,
        invoice: true
      }
    });

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    res.json(document);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch document', message: error.message });
  }
};

export const downloadDocument = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const document = await prisma.document.findUnique({
      where: { id }
    });

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    const filePath = path.resolve(document.filePath);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found on server' });
    }

    res.download(filePath, document.originalName);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to download document', message: error.message });
  }
};

export const deleteDocument = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const document = await prisma.document.findUnique({
      where: { id }
    });

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    // Удаляем файл с диска
    const filePath = path.resolve(document.filePath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Удаляем запись из БД
    await prisma.document.delete({
      where: { id }
    });

    res.json({ message: 'Document deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete document', message: error.message });
  }
};
