import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreateContractProductDTO } from '../types';

const prisma = new PrismaClient();

export const getProductsByContract = async (req: Request, res: Response) => {
  try {
    const { contractId } = req.params;
    const products = await prisma.contractProduct.findMany({
      where: { contractId },
      include: {
        shipments: {
          include: {
            shipment: true
          }
        }
      },
      orderBy: {
        createdAt: 'asc'
      }
    });
    res.json(products);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch products', message: error.message });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await prisma.contractProduct.findUnique({
      where: { id },
      include: {
        contract: {
          include: {
            client: true
          }
        },
        shipments: {
          include: {
            shipment: true
          }
        }
      }
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch product', message: error.message });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const data: CreateContractProductDTO = req.body;

    // Вычисляем totalPrice
    const totalPrice = data.quantity * data.pricePerUnit;

    const product = await prisma.contractProduct.create({
      data: {
        ...data,
        totalPrice
      },
      include: {
        contract: true
      }
    });

    res.status(201).json(product);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create product', message: error.message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data: Partial<CreateContractProductDTO> = req.body;

    // Пересчитываем totalPrice если изменились quantity или pricePerUnit
    const updateData: any = { ...data };
    if (data.quantity !== undefined || data.pricePerUnit !== undefined) {
      const currentProduct = await prisma.contractProduct.findUnique({
        where: { id }
      });

      if (currentProduct) {
        const quantity = data.quantity ?? currentProduct.quantity;
        const pricePerUnit = data.pricePerUnit ?? currentProduct.pricePerUnit;
        updateData.totalPrice = quantity * pricePerUnit;
      }
    }

    const product = await prisma.contractProduct.update({
      where: { id },
      data: updateData,
      include: {
        contract: true
      }
    });

    res.json(product);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update product', message: error.message });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.contractProduct.delete({
      where: { id }
    });
    res.json({ message: 'Product deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete product', message: error.message });
  }
};
