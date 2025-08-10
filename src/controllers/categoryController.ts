import { Request, Response } from 'express';
import { CategoryService } from '../services/categoryService';
import { logger } from '../utils/logger';

const categoryService = new CategoryService();

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.status(200).json(categories);
  } catch (error) {
    logger.error('Error retrieving categories:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};