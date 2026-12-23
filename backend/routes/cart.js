// backend/routes/cart.js
const express = require('express');
const { getCart, addCart, updateQty, removeCart } = require('../controllers/cart');

const router = express.Router();

router.get('/cart', getCart);
router.post('/api/cart', addCart);
router.patch('/api/cart/:productId', updateQty);
router.delete('/api/cart/:productId', removeCart);

module.exports = router;