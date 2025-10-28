const Joi = require('joi');

const id = Joi.number().integer();
const nombre = Joi.string().min(2).max(50);
const apellido = Joi.string().min(2).max(50);
const correo = Joi.string().email();
const salario = Joi.number().precision(2).min(0); // salario decimal con 2 decimales

const limit = Joi.number().integer();
const offset = Joi.number().integer();
const salario_min = Joi.number().precision(2).min(0);
const salario_max = Joi.number().precision(2).min(0);

const createEmpleadoSchema = Joi.object({
  nombre: nombre.required(),
  apellido: apellido.required(),
  correo: correo.required(),
  salario: salario.required(),
});

const updateEmpleadoSchema = Joi.object({
  nombre,
  apellido,
  correo,
  salario
});

const getEmpleadoSchema = Joi.object({
  id: id.required(),
});

const queryEmpleadoSchema = Joi.object({
  limit,
  offset,
  salario,
  salario_min,
  salario_max
});

module.exports = { createEmpleadoSchema, updateEmpleadoSchema, getEmpleadoSchema, queryEmpleadoSchema };
