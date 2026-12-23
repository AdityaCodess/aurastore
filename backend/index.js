// backend/index.js
require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

async function start() {
  try {
    if (!MONGO_URI) throw new Error('MONGO_URI is missing in .env');

    await mongoose.connect(MONGO_URI);
    console.log('[DB] Connected to MongoDB Atlas');

    app.listen(PORT, () => {
      console.log(`[SERVER] AURA backend running on http://localhost:${PORT}`);
      console.log(`[DOCS] Swagger UI available at http://localhost:${PORT}/api-docs`);
    });
  } catch (err) {
    console.error('[STARTUP ERROR]', err.message);
    process.exit(1);
  }
}

start();