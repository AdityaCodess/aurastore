// backend/routes/products.js
const express = require('express');
const { getAll, getCategories, getByCategory, getById } = require('../controllers/products');

const router = express.Router();

router.get('/', getAll);
router.get('/categories', getCategories);
router.get('/id/:id', getById);
router.get('/:category', getByCategory);

module.exports = router;