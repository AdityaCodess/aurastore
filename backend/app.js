// backend/app.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/error');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const favoriteRoutes = require('./routes/favorites');

const app = express();
const swaggerDoc = YAML.load(path.join(__dirname, 'docs', 'swagger.yaml'));

app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : '*',
  })
);
app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'AURA Backend API', docs: '/api-docs' });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));
app.use('/products', productRoutes);
app.use('/', cartRoutes);
app.use('/', favoriteRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;