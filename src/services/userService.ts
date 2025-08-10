import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Logger } from '../utils/logger';

const pool = new Pool();

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// User type definition
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'sales' | 'service';
}

// User Management Service
class UserService {
  // Create a new user
  static async createUser(req: Request, res: Response, next: NextFunction) {
    await body('name').isString().notEmpty().run(req);
    await body('email').isEmail().run(req);
    await body('role').isIn(['admin', 'sales', 'service']).run(req);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, role } = req.body;

    try {
      const client = await pool.connect();
      try {
        const result = await client.query(
          'INSERT INTO Users (name, email, role) VALUES ($1, $2, $3) RETURNING *',
          [name, email, role]
        );
        res.status(201).json(result.rows[0]);
      } finally {
        client.release();
      }
    } catch (err) {
      Logger.error('Error creating user', err);
      next(err);
    }
  }

  // Authenticate user and generate token
  static async authenticateUser(req: Request, res: Response, next: NextFunction) {
    await body('email').isEmail().run(req);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const client = await pool.connect();
      try {
        const result = await client.query('SELECT * FROM Users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user || !(await bcrypt.compare(password, user.password))) {
          return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
      } finally {
        client.release();
      }
    } catch (err) {
      Logger.error('Error authenticating user', err);
      next(err);
    }
  }

  // Get all users
  static async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const client = await pool.connect();
      try {
        const result = await client.query('SELECT id, name, email, role FROM Users');
        res.json(result.rows);
      } finally {
        client.release();
      }
    } catch (err) {
      Logger.error('Error retrieving users', err);
      next(err);
    }
  }

  // Error middleware
  static errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    Logger.error('Unhandled error', err);
    res.status(500).json({ message: 'Internal server error' });
  }
}

export default UserService;
