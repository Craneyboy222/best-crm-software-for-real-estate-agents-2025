import Joi from 'joi';

export const validateUser = (user) => {
  const schema = Joi.object({
    name: Joi.string().max(255).required(),
    email: Joi.string().email().required(),
    role: Joi.string().valid('admin', 'sales', 'service').required()
  });
  return schema.validate(user);
};

export const validateCommunication = (communication) => {
  const schema = Joi.object({
    userId: Joi.number().integer().required(),
    type: Joi.string().valid('email', 'call', 'chat').required(),
    timestamp: Joi.date().required()
  });
  return schema.validate(communication);
};