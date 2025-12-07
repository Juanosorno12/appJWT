const express = require('express');
require('dotenv').config();
const bodyParser = require('body-parser');

const { sequelize } = require('./models');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const inventoryRoutes = require('./routes/inventories');
const brandRoutes = require('./routes/brands');
const typeRoutes = require('./routes/types');
const stateRoutes = require('./routes/states');

const app = express();
app.use(bodyParser.json());

// Rutas
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/inventories', inventoryRoutes);
app.use('/brands', brandRoutes);
app.use('/types', typeRoutes);
app.use('/states', stateRoutes);

// iniciar DB y servidor
const PORT = process.env.PORT || 3000;
sequelize.sync({ alter: true })   // para desarrollo; en producción usar migraciones
  .then(() => {
    console.log('DB conectada y modelos sincronizados');
    app.listen(PORT, () => console.log(`Server escuchando en puerto ${PORT}`));
  })
  .catch(err => {
    console.error('Error conectando DB', err);
  });