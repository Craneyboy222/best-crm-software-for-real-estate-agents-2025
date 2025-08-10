import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validateOrderRequest, validateOrderResponse } from '../utils/validation';
import { logError, logInfo } from '../utils/logger';

// Initialize PostgreSQL client
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Define TypeScript interfaces
interface Order {
  id: string;
  userId: number;
  serviceId: number;
  amount: number;
  transactionDate: Date;
}

// Order Service Class
class OrderService {
  // Method to create a new order
  async createOrder(req: Request, res: Response): Promise<void> {
    try {
      // Validate JWT Token
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).send('Unauthorized');
        return;
      }
      const token = authHeader.split(' ')[1];
      jwt.verify(token, JWT_SECRET);

      // Validate request body
      const validationErrors = validateOrderRequest(req.body);
      if (validationErrors.length > 0) {
        res.status(400).json({ errors: validationErrors });
        return;
      }

      const { userId, serviceId, amount } = req.body;
      const orderId = uuidv4();
      const transactionDate = new Date();

      const order: Order = {
        id: orderId,
        userId,
        serviceId,
        amount,
        transactionDate,
      };

      // Insert order into the database
      await pool.query(
        'INSERT INTO Transactions (id, userId, serviceId, amount, transactionDate) VALUES ($1, $2, $3, $4, $5)',
        [order.id, order.userId, order.serviceId, order.amount, order.transactionDate]
      );

      // Validate response
      const responseValidationErrors = validateOrderResponse(order);
      if (responseValidationErrors.length > 0) {
        res.status(500).json({ errors: responseValidationErrors });
        return;
      }

      // Log success
      logInfo(`Order ${orderId} created successfully.`);

      // Send response
      res.status(201).json(order);
    } catch (error: any) {
      logError(error.message);
      res.status(500).send('Internal Server Error');
    }
  }

  // Method to retrieve order history
  async getOrderHistory(req: Request, res: Response): Promise<void> {
    try {
      // Validate JWT Token
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).send('Unauthorized');
        return;
      }
      const token = authHeader.split(' ')[1];
      jwt.verify(token, JWT_SECRET);

      const { userId } = req.query;
      if (!userId) {
        res.status(400).send('Bad Request: Missing userId');
        return;
      }

      const result = await pool.query('SELECT * FROM Transactions WHERE userId = $1', [userId]);
      const orders: Order[] = result.rows;

      // Log success
      logInfo(`Retrieved order history for user ${userId}.`);

      // Send response
      res.status(200).json(orders);
    } catch (error: any) {
      logError(error.message);
      res.status(500).send('Internal Server Error');
    }
  }
}

export default new OrderService();
