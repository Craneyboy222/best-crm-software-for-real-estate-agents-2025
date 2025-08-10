import express from 'express';
import { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { checkAuth, checkRole } from '../middleware/auth';
import { createProduct, getProducts, updateProduct, deleteProduct } from '../controllers/products';
import { Product } from '../models/Product';

const router = express.Router();

// Request/Response validation middleware
const validateProduct = [
  body('name').isString().notEmpty().withMessage('Product name is required'),
  body('serviceType').isString().notEmpty().withMessage('Service type is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('communicationVolume').isInt({ gt: 0 }).withMessage('Communication volume must be a positive integer'),
];

// Error handling middleware
function handleErrors(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

// Route: GET /api/products - Retrieve all products
router.get('/', checkAuth, async (req: Request, res: Response) => {
  try {
    const products = await getProducts();
    res.json(products);
  } catch (error) {
    console.error('Error retrieving products:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route: POST /api/products - Create a new product
router.post('/', checkAuth, checkRole(['admin']), validateProduct, handleErrors, async (req: Request, res: Response) => {
  try {
    const { name, serviceType, price, communicationVolume } = req.body;
    const newProduct = await createProduct({ name, serviceType, price, communicationVolume });
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route: PUT /api/products/:id - Update a product
router.put('/:id', checkAuth, checkRole(['admin']), validateProduct, handleErrors, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, serviceType, price, communicationVolume } = req.body;
    const updatedProduct = await updateProduct(id, { name, serviceType, price, communicationVolume });
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route: DELETE /api/products/:id - Delete a product
router.delete('/:id', checkAuth, checkRole(['admin']), async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await deleteProduct(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
