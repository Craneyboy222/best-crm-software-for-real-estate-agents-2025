import { Request, Response } from 'express';
import { ProductService } from '../services/productService';
import { logger } from '../utils/logger';

const productService = new ProductService();

export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await productService.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    logger.error('Error retrieving products:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};