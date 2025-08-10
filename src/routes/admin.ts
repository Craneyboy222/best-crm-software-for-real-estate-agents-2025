import express from 'express';
import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { getUsers, createUser, updateUserRole, deleteUser } from '../controllers/adminController';
import { verifyAdmin } from '../middleware/authMiddleware';

const router = express.Router();

// Middleware for validating request body
const validateUser = [
  body('name').isString().withMessage('Name must be a string'),
  body('email').isEmail().withMessage('Must be a valid email'),
  body('role').isIn(['admin', 'sales', 'service']).withMessage('Invalid role'),
];

// Error handling middleware
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to get all users
router.get('/users', verifyAdmin, async (req: Request, res: Response) => {
  try {
    const users = await getUsers();
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to create a new user
router.post('/users', verifyAdmin, validateUser, handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const { name, email, role } = req.body;
    const newUser = await createUser(name, email, role);
    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to update a user's role
router.patch('/users/:id/role', verifyAdmin, [
  body('role').isIn(['admin', 'sales', 'service']).withMessage('Invalid role'),
], handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id);
    const { role } = req.body;
    const updatedUser = await updateUserRole(userId, role);
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error('Error updating user role:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to delete a user
router.delete('/users/:id', verifyAdmin, async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id);
    await deleteUser(userId);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
