'use strict';

const { EmpleadoSchema, EMPLEADO_TABLE } = require('./../models/empleados.model');

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.createTable(EMPLEADO_TABLE, EmpleadoSchema);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable(EMPLEADO_TABLE);
  }
};
