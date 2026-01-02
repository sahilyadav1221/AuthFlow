const Joi = require('joi');

const createSchema = Joi.object({
  title: Joi.string().min(1).required(),
  description: Joi.string().allow('', null),
  status: Joi.string().valid('pending', 'in_progress', 'done').optional()
});

const updateSchema = Joi.object({
  title: Joi.string().min(1).optional(),
  description: Joi.string().allow('', null).optional(),
  status: Joi.string().valid('pending', 'in_progress', 'done').optional()
}).min(1);

exports.validateTaskCreate = (req, res, next) => {
  const { error } = createSchema.validate(req.body);
  if (error) {
    const err = new Error(error.details.map((d) => d.message).join(', '));
    err.status = 400;
    return next(err);
  }
  next();
};

exports.validateTaskUpdate = (req, res, next) => {
  const { error } = updateSchema.validate(req.body);
  if (error) {
    const err = new Error(error.details.map((d) => d.message).join(', '));
    err.status = 400;
    return next(err);
  }
  next();
};
