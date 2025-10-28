const express = require('express');
const cors = require('cors');
const routerApi = require('./routes');

const { logErrors, errorHandler, boomErrorHandler, ormErrorHandler } = require('./middlewares/error.handler');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Permitir cualquier solicitud CORS
app.use(cors());

// Rutas
app.get('/', (req, res) => {
  res.send('Servicio de Backend Tienda de Manaco');
});

routerApi(app);

// Manejo de errores
app.use(logErrors);
app.use(ormErrorHandler);
app.use(boomErrorHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log('Puerto Backend ' + port);
});
