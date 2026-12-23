// backend/utils/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('[SEED] Connected to MongoDB Atlas');

    const res = await fetch('https://fakestoreapi.com/products');
    if (!res.ok) throw new Error('Failed to fetch from Fake Store API');
    const data = await res.json();

    await Product.deleteMany({});
    await Product.insertMany(data);
    console.log(`[SEED] Inserted ${data.length} products into MongoDB Atlas`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('[SEED ERROR]', err.message);
    process.exit(1);
  }
}

seed();