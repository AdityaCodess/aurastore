// backend/routes/favorites.js
const express = require('express');
const { getFavorites, addFavorite, removeFavorite } = require('../controllers/favorites');

const router = express.Router();

router.get('/favorites', getFavorites);
router.post('/api/favorites', addFavorite);
router.delete('/api/favorites/:productId', removeFavorite);

module.exports = router;