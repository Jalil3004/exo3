const Joi = require('joi');

const createTaskSchema = Joi.object({
  title: Joi.string().min(1).max(150).required(),
  description: Joi.string().allow('', null).max(2000),
  status: Joi.string().valid('todo', 'doing', 'done'),
});

const updateTaskSchema = Joi.object({
  title: Joi.string().min(1).max(150),
  description: Joi.string().allow('', null).max(2000),
  status: Joi.string().valid('todo', 'doing', 'done'),
}).min(1);

const assignTaskSchema = Joi.object({
  assigneeId: Joi.number().integer().positive().required(),
});

module.exports = { createTaskSchema, updateTaskSchema, assignTaskSchema };
