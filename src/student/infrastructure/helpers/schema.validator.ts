import Joi from 'joi';

export const studentSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  grade: Joi.string().min(1).max(10).required(),
  classroom: Joi.string().min(1).max(5).required(),
  school_id: Joi.number().optional(),
  dni: Joi.number().required(),
});