const express = require('express');

const EmpleadosService = require('../services/empleados.service');
const validatorHandler = require('../middlewares/validator.handler');
const { 
  createEmpleadoSchema, 
  updateEmpleadoSchema, 
  getEmpleadoSchema, 
  queryEmpleadoSchema 
} = require('../schemas/empleados.schema');

const router = express.Router();
const service = new EmpleadosService();

router.get('/',
  validatorHandler(queryEmpleadoSchema, 'query'),
  async (req, res, next) => {
    try {
      const empleados = await service.find(req.query);
      res.json(empleados);
    } catch (error) {
      next(error);
    }
  }
);

router.get('/:id',
  validatorHandler(getEmpleadoSchema, 'params'),
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const empleado = await service.findOne(id);
      res.json(empleado);
    } catch (error) {
      next(error);
    }
  }
);

router.post('/',
  validatorHandler(createEmpleadoSchema, 'body'),
  async (req, res, next) => {
    try {
      const body = req.body;
      const newEmpleado = await service.create(body);
      res.status(201).json(newEmpleado);
    } catch (error) {
      next(error);
    }
  }
);

router.patch('/:id',
  validatorHandler(getEmpleadoSchema, 'params'),
  validatorHandler(updateEmpleadoSchema, 'body'),
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const body = req.body;
      const empleado = await service.update(id, body);
      res.json(empleado);
    } catch (error) {
      next(error);
    }
  }
);

router.delete('/:id',
  validatorHandler(getEmpleadoSchema, 'params'),
  async (req, res, next) => {
    try {
      const { id } = req.params;
      await service.delete(id);
      res.status(201).json({ id });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
