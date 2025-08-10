import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthService } from '../services/authService';
import { logger } from '../utils/logger';

const authService = new AuthService();

export const login = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const token = await authService.authenticate(req.body);
    res.status(200).json({ token });
  } catch (error) {
    logger.error('Authentication error:', error);
    res.status(401).json({ message: 'Unauthorized' });
  }
};