import Joi from 'joi';

export const schoolSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  address: Joi.string().min(10).max(200).required(),
  email: Joi.string().email().required(),
  phone: Joi.number().integer().required(),
});