import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreateContractDTO } from '../types';

const prisma = new PrismaClient();

export const getAllContracts = async (req: Request, res: Response) => {
  try {
    const contracts = await prisma.contract.findMany({
      include: {
        client: true,
        products: true,
        shipments: true,
        invoices: true,
        documents: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    res.json(contracts);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch contracts', message: error.message });
  }
};

export const getContractById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const contract = await prisma.contract.findUnique({
      where: { id },
      include: {
        client: true,
        products: {
          include: {
            shipments: {
              include: {
                shipment: true
              }
            }
          }
        },
        shipments: {
          include: {
            items: {
              include: {
                contractProduct: true
              }
            },
            documents: true
          }
        },
        invoices: {
          include: {
            documents: true
          }
        },
        documents: true
      }
    });

    if (!contract) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json(contract);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch contract', message: error.message });
  }
};

export const createContract = async (req: Request, res: Response) => {
  try {
    const data: CreateContractDTO = req.body;

    const contract = await prisma.contract.create({
      data: {
        ...data,
        signDate: new Date(data.signDate),
        deliveryDate: data.deliveryDate ? new Date(data.deliveryDate) : undefined
      },
      include: {
        client: true
      }
    });

    res.status(201).json(contract);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create contract', message: error.message });
  }
};

export const updateContract = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: Partial<CreateContractDTO> = req.body;

    const updateData: any = { ...data };
    if (data.signDate) {
      updateData.signDate = new Date(data.signDate);
    }
    if (data.deliveryDate) {
      updateData.deliveryDate = new Date(data.deliveryDate);
    }

    const contract = await prisma.contract.update({
      where: { id },
      data: updateData,
      include: {
        client: true,
        products: true,
        shipments: true,
        invoices: true
      }
    });

    res.json(contract);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update contract', message: error.message });
  }
};

export const deleteContract = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.contract.delete({
      where: { id }
    });
    res.json({ message: 'Contract deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete contract', message: error.message });
  }
};

export const getContractsByClient = async (req: Request, res: Response) => {
  try {
    const { clientId } = req.params;
    const contracts = await prisma.contract.findMany({
      where: { clientId },
      include: {
        products: true,
        shipments: true,
        invoices: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    res.json(contracts);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch contracts', message: error.message });
  }
};
