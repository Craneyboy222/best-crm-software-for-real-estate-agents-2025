import Joi from 'joi';

export const validateData = (data: object) => {
  const schema = Joi.object({
    id: Joi.number().integer().required(),
    name: Joi.string().max(255).required(),
    email: Joi.string().email().required(),
    role: Joi.string().valid('admin', 'sales', 'service').required()
  });

  const { error } = schema.validate(data);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
};