import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { User } from '../types';

const router = express.Router();
const pool = new Pool({
  host: 'your-db-host',
  user: 'your-db-user',
  password: 'your-db-password',
  database: 'your-db-name',
  port: 5432
});

// Middleware for error handling
const handleErrors = (fn: any) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Route to get all users
router.get('/', authenticateToken, authorizeRole(['admin']), handleErrors(async (req: Request, res: Response) => {
  const result = await pool.query('SELECT id, name, email, role FROM Users');
  res.json(result.rows);
}));

// Route to create a new user
router.post('/', [
  authenticateToken,
  authorizeRole(['admin']),
  body('name').isString(),
  body('email').isEmail(),
  body('role').isIn(['admin', 'sales', 'service'])
], handleErrors(async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, role } = req.body;

  const result = await pool.query(
    'INSERT INTO Users (name, email, role) VALUES ($1, $2, $3) RETURNING id, name, email, role',
    [name, email, role]
  );

  res.status(201).json(result.rows[0]);
}));

// Error handling middleware
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

export default router;
