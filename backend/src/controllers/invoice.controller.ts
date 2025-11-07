import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreateInvoiceDTO, UpdateInvoiceStatusDTO, InvoiceStatus } from '../types';

const prisma = new PrismaClient();

export const getAllInvoices = async (req: Request, res: Response) => {
  try {
    const invoices = await prisma.invoice.findMany({
      include: {
        contract: {
          include: {
            client: true
          }
        },
        documents: true
      },
      orderBy: {
        issueDate: 'desc'
      }
    });
    res.json(invoices);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch invoices', message: error.message });
  }
};

export const getInvoiceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const invoice = await prisma.invoice.findUnique({
      where: { id },
      include: {
        contract: {
          include: {
            client: true,
            products: true
          }
        },
        documents: true
      }
    });

    if (!invoice) {
      return res.status(404).json({ error: 'Invoice not found' });
    }

    res.json(invoice);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch invoice', message: error.message });
  }
};

export const getInvoicesByContract = async (req: Request, res: Response) => {
  try {
    const { contractId } = req.params;
    const invoices = await prisma.invoice.findMany({
      where: { contractId },
      include: {
        documents: true
      },
      orderBy: {
        issueDate: 'desc'
      }
    });
    res.json(invoices);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch invoices', message: error.message });
  }
};

export const createInvoice = async (req: Request, res: Response) => {
  try {
    const data: CreateInvoiceDTO = req.body;

    const invoice = await prisma.invoice.create({
      data: {
        ...data,
        issueDate: data.issueDate ? new Date(data.issueDate) : new Date(),
        sentDate: data.sentDate ? new Date(data.sentDate) : undefined,
        dueDate: new Date(data.dueDate),
        paidDate: data.paidDate ? new Date(data.paidDate) : undefined
      },
      include: {
        contract: {
          include: {
            client: true
          }
        }
      }
    });

    res.status(201).json(invoice);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create invoice', message: error.message });
  }
};

export const updateInvoice = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: Partial<CreateInvoiceDTO> = req.body;

    const updateData: any = { ...data };
    if (data.issueDate) updateData.issueDate = new Date(data.issueDate);
    if (data.sentDate) updateData.sentDate = new Date(data.sentDate);
    if (data.dueDate) updateData.dueDate = new Date(data.dueDate);
    if (data.paidDate) updateData.paidDate = new Date(data.paidDate);

    const invoice = await prisma.invoice.update({
      where: { id },
      data: updateData,
      include: {
        contract: {
          include: {
            client: true
          }
        }
      }
    });

    res.json(invoice);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update invoice', message: error.message });
  }
};

export const updateInvoiceStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, sentDate, paidDate }: UpdateInvoiceStatusDTO = req.body;

    const updateData: any = { status };

    // Автоматически устанавливаем даты в зависимости от статуса
    if (status === InvoiceStatus.SENT && !sentDate) {
      updateData.sentDate = new Date();
    } else if (sentDate) {
      updateData.sentDate = new Date(sentDate);
    }

    if (status === InvoiceStatus.PAID && !paidDate) {
      updateData.paidDate = new Date();
    } else if (paidDate) {
      updateData.paidDate = new Date(paidDate);
    }

    const invoice = await prisma.invoice.update({
      where: { id },
      data: updateData,
      include: {
        contract: {
          include: {
            client: true
          }
        }
      }
    });

    res.json(invoice);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update invoice status', message: error.message });
  }
};

export const deleteInvoice = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.invoice.delete({
      where: { id }
    });
    res.json({ message: 'Invoice deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete invoice', message: error.message });
  }
};
