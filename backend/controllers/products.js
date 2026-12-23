const Product = require('../models/Product');

async function getAll(req, res, next) {
  try {
    const products = await Product.find().sort({ id: 1 });
    console.log(`[PRODUCTS] Returned ${products.length} products`);
    res.json(products);
  } catch (err) {
    next(err);
  }
}

async function getCategories(req, res, next) {
  try {
    const categories = await Product.distinct('category');
    console.log(`[PRODUCTS] Returned ${categories.length} categories`);
    res.json(categories);
  } catch (err) {
    next(err);
  }
}

async function getByCategory(req, res, next) {
  try {
    const cat = decodeURIComponent(req.params.category).toLowerCase();
    const products = await Product.find({ category: cat }).sort({ id: 1 });
    console.log(`[PRODUCTS] Returned ${products.length} products for category "${cat}"`);
    res.json(products);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }
    const product = await Product.findOne({ id });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    console.log(`[PRODUCTS] Returned product #${id}: ${product.title}`);
    res.json(product);
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getCategories, getByCategory, getById };