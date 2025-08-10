import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { User } from '../models/user'; // Assuming there's a User model defined
import logger from '../utils/logger';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRATION = '1h';

interface TokenPayload {
  id: number;
  email: string;
  role: 'admin' | 'sales' | 'service';
}

export const generateToken = (user: TokenPayload): string => {
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
};

export const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) {
    logger.error('No token provided');
    return res.status(401).json({ message: 'Access token is missing or invalid' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      logger.error('Token verification failed', err);
      return res.status(403).json({ message: 'Token is invalid or expired' });
    }
    req.user = user as TokenPayload;
    next();
  });
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.warn('Validation errors', { errors: errors.array() });
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });
    if (!user || !(await user.isValidPassword(password))) {
      logger.warn('Invalid email or password', { email });
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    logger.info('User logged in successfully', { userId: user.id });
    return res.json({ token });
  } catch (error) {
    logger.error('Login error', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const validateRequest = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.warn('Validation failed', { errors: errors.array() });
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
