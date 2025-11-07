import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreateClientDTO } from '../types';

const prisma = new PrismaClient();

export const getAllClients = async (req: Request, res: Response) => {
  try {
    const clients = await prisma.client.findMany({
      include: {
        contracts: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    res.json(clients);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch clients', message: error.message });
  }
};

export const getClientById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const client = await prisma.client.findUnique({
      where: { id },
      include: {
        contracts: {
          include: {
            products: true,
            shipments: true,
            invoices: true
          }
        }
      }
    });

    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    res.json(client);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch client', message: error.message });
  }
};

export const createClient = async (req: Request, res: Response) => {
  try {
    const data: CreateClientDTO = req.body;
    const client = await prisma.client.create({
      data
    });
    res.status(201).json(client);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create client', message: error.message });
  }
};

export const updateClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: Partial<CreateClientDTO> = req.body;

    const client = await prisma.client.update({
      where: { id },
      data
    });

    res.json(client);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update client', message: error.message });
  }
};

export const deleteClient = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.client.delete({
      where: { id }
    });
    res.json({ message: 'Client deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete client', message: error.message });
  }
};
