import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreateShipmentDTO, CreateShipmentItemDTO } from '../types';

const prisma = new PrismaClient();

export const getAllShipments = async (req: Request, res: Response) => {
  try {
    const shipments = await prisma.shipment.findMany({
      include: {
        contract: {
          include: {
            client: true
          }
        },
        items: {
          include: {
            contractProduct: true
          }
        },
        documents: true
      },
      orderBy: {
        shipmentDate: 'desc'
      }
    });
    res.json(shipments);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch shipments', message: error.message });
  }
};

export const getShipmentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const shipment = await prisma.shipment.findUnique({
      where: { id },
      include: {
        contract: {
          include: {
            client: true
          }
        },
        items: {
          include: {
            contractProduct: true
          }
        },
        documents: true
      }
    });

    if (!shipment) {
      return res.status(404).json({ error: 'Shipment not found' });
    }

    res.json(shipment);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch shipment', message: error.message });
  }
};

export const getShipmentsByContract = async (req: Request, res: Response) => {
  try {
    const { contractId } = req.params;
    const shipments = await prisma.shipment.findMany({
      where: { contractId },
      include: {
        items: {
          include: {
            contractProduct: true
          }
        },
        documents: true
      },
      orderBy: {
        shipmentDate: 'desc'
      }
    });
    res.json(shipments);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch shipments', message: error.message });
  }
};

export const createShipment = async (req: Request, res: Response) => {
  try {
    const data: CreateShipmentDTO = req.body;

    const shipment = await prisma.shipment.create({
      data: {
        ...data,
        shipmentDate: new Date(data.shipmentDate)
      },
      include: {
        contract: true,
        items: true
      }
    });

    res.status(201).json(shipment);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create shipment', message: error.message });
  }
};

export const updateShipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: Partial<CreateShipmentDTO> = req.body;

    const updateData: any = { ...data };
    if (data.shipmentDate) {
      updateData.shipmentDate = new Date(data.shipmentDate);
    }

    const shipment = await prisma.shipment.update({
      where: { id },
      data: updateData,
      include: {
        contract: true,
        items: {
          include: {
            contractProduct: true
          }
        }
      }
    });

    res.json(shipment);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update shipment', message: error.message });
  }
};

export const deleteShipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.shipment.delete({
      where: { id }
    });
    res.json({ message: 'Shipment deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete shipment', message: error.message });
  }
};

// Shipment Items
export const addShipmentItem = async (req: Request, res: Response) => {
  try {
    const data: CreateShipmentItemDTO = req.body;

    const item = await prisma.shipmentItem.create({
      data,
      include: {
        contractProduct: true,
        shipment: true
      }
    });

    res.status(201).json(item);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to add shipment item', message: error.message });
  }
};

export const updateShipmentItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: Partial<CreateShipmentItemDTO> = req.body;

    const item = await prisma.shipmentItem.update({
      where: { id },
      data,
      include: {
        contractProduct: true
      }
    });

    res.json(item);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update shipment item', message: error.message });
  }
};

export const deleteShipmentItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.shipmentItem.delete({
      where: { id }
    });
    res.json({ message: 'Shipment item deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete shipment item', message: error.message });
  }
};
