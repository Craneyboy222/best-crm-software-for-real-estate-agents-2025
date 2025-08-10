import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { OrderService } from '../services/OrderService';
import { Order } from '../models/Order';

const router = express.Router();
const orderService = new OrderService();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/orders - Retrieve all orders
router.get('/', authenticateToken, authorizeRole(['admin', 'sales']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await orderService.getAllOrders();
    res.json(orders);
  } catch (err) {
    next(err);
  }
});

// POST /api/orders - Create a new order
router.post('/',
  authenticateToken,
  authorizeRole(['admin', 'sales']),
  body('userId').isInt(),
  body('serviceId').isInt(),
  body('amount').isDecimal(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const newOrder: Order = req.body;
      const createdOrder = await orderService.createOrder(newOrder);
      res.status(201).json(createdOrder);
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/orders/:orderId - Retrieve a specific order
router.get('/:orderId',
  authenticateToken,
  authorizeRole(['admin', 'sales']),
  param('orderId').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.orderId, 10);
      const order = await orderService.getOrderById(orderId);
      if (order) {
        res.json(order);
      } else {
        res.status(404).json({ error: 'Order not found' });
      }
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/orders/:orderId - Update a specific order
router.put('/:orderId',
  authenticateToken,
  authorizeRole(['admin', 'sales']),
  param('orderId').isInt(),
  body('amount').optional().isDecimal(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.orderId, 10);
      const updatedData: Partial<Order> = req.body;
      const updatedOrder = await orderService.updateOrder(orderId, updatedData);
      if (updatedOrder) {
        res.json(updatedOrder);
      } else {
        res.status(404).json({ error: 'Order not found' });
      }
    } catch (err) {
      next(err);
    }
  }
);

// DELETE /api/orders/:orderId - Delete a specific order
router.delete('/:orderId',
  authenticateToken,
  authorizeRole(['admin', 'sales']),
  param('orderId').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.orderId, 10);
      const success = await orderService.deleteOrder(orderId);
      if (success) {
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Order not found' });
      }
    } catch (err) {
      next(err);
    }
  }
);

router.use(errorHandler);

export default router;
