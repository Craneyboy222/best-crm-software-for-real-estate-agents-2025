import { Request, Response } from 'express';
import { ReviewService } from '../services/reviewService';
import { logger } from '../utils/logger';

const reviewService = new ReviewService();

export const getReviews = async (req: Request, res: Response) => {
  try {
    const reviews = await reviewService.getAllReviews();
    res.status(200).json(reviews);
  } catch (error) {
    logger.error('Error retrieving reviews:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};