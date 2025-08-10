import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { logError } from '../utils/logger';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  communicationVolume: number;
}

// Initialize PostgreSQL pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// JWT secret key
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Authentication middleware
function authenticate(req: Request, res: Response, next: NextFunction) {
  const token = req.headers['authorization'];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Failed to authenticate token' });
    }
    req.user = decoded;
    next();
  });
}

// Product validation
const validateProduct = [
  body('name').isString().withMessage('Name must be a string'),
  body('description').isString().withMessage('Description must be a string'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('communicationVolume').isInt({ gt: 0 }).withMessage('Communication volume must be a positive integer')
];

// Error handling middleware
function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  logError(err);
  res.status(500).json({ message: 'Internal Server Error' });
}

// Create a new product
async function createProduct(req: Request, res: Response) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, description, price, communicationVolume } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO Products (name, description, price, communicationVolume) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, description, price, communicationVolume]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

// Retrieve all products
async function getProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await pool.query('SELECT * FROM Products');
    res.status(200).json(result.rows);
  } catch (err) {
    next(err);
  }
}

// Update a product
async function updateProduct(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { id } = req.params;
  const { name, description, price, communicationVolume } = req.body;
  try {
    const result = await pool.query(
      'UPDATE Products SET name = $1, description = $2, price = $3, communicationVolume = $4 WHERE id = $5 RETURNING *',
      [name, description, price, communicationVolume, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

// Delete a product
async function deleteProduct(req: Request, res: Response, next: NextFunction) {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM Products WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (err) {
    next(err);
  }
}

export {
  authenticate,
  validateProduct,
  errorHandler,
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct
};