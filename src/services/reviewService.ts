import { Request, Response } from 'express';
import { Review } from '../models/reviewModel';
import { logger } from '../utils/logger';

export const getReviews = async (req: Request, res: Response) => {
  try {
    const reviews = await Review.findAll();
    res.status(200).json(reviews);
  } catch (error) {
    logger.error('Error retrieving reviews', { error });
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createReview = async (req: Request, res: Response) => {
  try {
    const { userId, productId, content } = req.body;
    const newReview = await Review.create({ userId, productId, content });
    res.status(201).json(newReview);
  } catch (error) {
    logger.error('Error creating review', { error });
    res.status(500).json({ message: 'Internal server error' });
  }
};