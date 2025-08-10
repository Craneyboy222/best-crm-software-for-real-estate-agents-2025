import { Request, Response } from 'express';
import { Category } from '../models/categoryModel';
import { logger } from '../utils/logger';

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await Category.findAll();
    res.status(200).json(categories);
  } catch (error) {
    logger.error('Error retrieving categories', { error });
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const newCategory = await Category.create({ name });
    res.status(201).json(newCategory);
  } catch (error) {
    logger.error('Error creating category', { error });
    res.status(500).json({ message: 'Internal server error' });
  }
};