import { Request, Response } from 'express';
import { OrderService } from '../services/orderService';
import { logger } from '../utils/logger';

const orderService = new OrderService();

export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json(orders);
  } catch (error) {
    logger.error('Error retrieving orders:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};