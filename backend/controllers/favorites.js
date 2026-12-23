const Favorite = require('../models/Favorite');

async function getFavorites(req, res, next) {
  try {
    const items = await Favorite.find().sort({ createdAt: -1 });
    console.log(`[FAVORITES] Returned ${items.length} favorite items`);
    res.json(items);
  } catch (err) {
    next(err);
  }
}

async function addFavorite(req, res, next) {
  try {
    const { productId, id, title, price, image, category, rating } = req.body;
    const pid = Number(productId ?? id);

    if (!pid || !title || price == null || !image) {
      return res.status(400).json({ message: 'Missing required product fields' });
    }

    const existing = await Favorite.findOne({ productId: pid });
    if (existing) {
      console.log(`[FAVORITES] Product #${pid} is already in favorites`);
      return res.status(200).json({ message: 'Already in favorites', item: existing });
    }

    const item = await Favorite.create({
      productId: pid,
      title,
      price: Number(price),
      image,
      category: category || '',
      rating: rating || { rate: 0, count: 0 },
    });

    console.log(`[FAVORITES] Added product #${pid} (${title}) to favorites`);
    res.status(201).json({ message: 'Product added to favourites', item });
  } catch (err) {
    next(err);
  }
}

async function removeFavorite(req, res, next) {
  try {
    const pid = Number(req.params.productId);
    const deleted = await Favorite.findOneAndDelete({ productId: pid });
    if (!deleted) return res.status(404).json({ message: 'Item not found in favorites' });

    console.log(`[FAVORITES] Removed product #${pid} from favorites`);
    res.json({ message: 'Product removed from favourites', productId: pid });
  } catch (err) {
    next(err);
  }
}

module.exports = { getFavorites, addFavorite, removeFavorite };