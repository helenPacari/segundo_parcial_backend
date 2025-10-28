const express = require('express');

const empleadosRouter = require('./empleados.router');

function routerApi(app) {
  const router = express.Router();
  app.use('/api', router);
  router.use('/empleados', empleadosRouter);

}

module.exports = routerApi;
