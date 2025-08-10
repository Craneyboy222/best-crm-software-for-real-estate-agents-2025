import { body, param } from 'express-validator';

export const userValidationRules = [
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('role').isIn(['admin', 'sales', 'service'])
];

export const communicationValidationRules = [
  body('userId').isInt(),
  body('type').isIn(['email', 'call', 'chat']),
  body('timestamp').isISO8601()
];