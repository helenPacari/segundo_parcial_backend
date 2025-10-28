const faker = require('faker');
const { Op } = require('sequelize');
const boom = require('@hapi/boom');

const { models } = require('../libs/sequelize');

class EmpleadosService {

  constructor(){
    this.empleados = [];
    this.generate();
  }

  generate() {
    const limit = 50; // generar 50 empleados de prueba
    for (let index = 0; index < limit; index++) {
      this.empleados.push({
        id: faker.datatype.uuid(),
        nombre: faker.name.firstName(),
        apellido: faker.name.lastName(),
        correo: faker.internet.email(),
        salario: parseFloat(faker.finance.amount(1000, 5000, 2)), // salario entre 1000 y 5000
      });
    }
  }

  async create(data) {
    const newEmpleado = await models.Empleado.create(data);
    return newEmpleado;
  }

  async find(query) {
    const options = {
      where: {}
    };

    const { limit, offset } = query;
    if (limit) options.limit = parseInt(limit);
    if (offset) options.offset = parseInt(offset);

    const { salario } = query;
    if (salario) options.where.salario = salario;

    const { salario_min, salario_max } = query;
    if (salario_min && salario_max) {
      options.where.salario = {
        [Op.gte]: salario_min,
        [Op.lte]: salario_max,
      };
    }

    const empleados = await models.Empleado.findAll(options);
    return empleados;
  }

  async findOne(id) {
    const empleado = this.empleados.find(item => item.id === id);
    if (!empleado) {
      throw boom.notFound('Empleado no encontrado');
    }
    return empleado;
  }

  async update(id, changes) {
    const index = this.empleados.findIndex(item => item.id === id);
    if (index === -1) {
      throw boom.notFound('Empleado no encontrado');
    }
    const empleado = this.empleados[index];
    this.empleados[index] = {
      ...empleado,
      ...changes
    };
    return this.empleados[index];
  }

  async delete(id) {
    const index = this.empleados.findIndex(item => item.id === id);
    if (index === -1) {
      throw boom.notFound('Empleado no encontrado');
    }
    this.empleados.splice(index, 1);
    return { id };
  }

}

module.exports = EmpleadosService;
