const Cart = require('../models/Cart');

async function getCart(req, res, next) {
  try {
    const items = await Cart.find().sort({ createdAt: -1 });
    console.log(`[CART] Returned ${items.length} cart items`);
    res.json(items);
  } catch (err) {
    next(err);
  }
}

async function addCart(req, res, next) {
  try {
    const { productId, id, title, price, image, category, qty = 1 } = req.body;
    const pid = Number(productId ?? id);

    if (!pid || !title || price == null || !image) {
      return res.status(400).json({ message: 'Missing required product fields' });
    }

    const existing = await Cart.findOne({ productId: pid });
    if (existing) {
      existing.qty += Math.max(1, Number(qty));
      await existing.save();
      console.log(`[CART] Updated qty for product #${pid} -> ${existing.qty}`);
      return res.status(200).json({ message: 'Product quantity updated in cart', item: existing });
    }

    const item = await Cart.create({
      productId: pid,
      title,
      price: Number(price),
      image,
      category: category || '',
      qty: Math.max(1, Number(qty)),
    });

    console.log(`[CART] Added product #${pid} (${title}) to cart`);
    res.status(201).json({ message: 'Product added to cart', item });
  } catch (err) {
    next(err);
  }
}

async function updateQty(req, res, next) {
  try {
    const pid = Number(req.params.productId);
    const qty = Math.max(1, Number(req.body.qty));

    const item = await Cart.findOneAndUpdate(
      { productId: pid },
      { qty },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Item not found in cart' });

    console.log(`[CART] Set qty for product #${pid} -> ${qty}`);
    res.json({ message: 'Cart updated', item });
  } catch (err) {
    next(err);
  }
}

async function removeCart(req, res, next) {
  try {
    const pid = Number(req.params.productId);
    const deleted = await Cart.findOneAndDelete({ productId: pid });
    if (!deleted) return res.status(404).json({ message: 'Item not found in cart' });

    console.log(`[CART] Removed product #${pid} from cart`);
    res.json({ message: 'Product removed from cart', productId: pid });
  } catch (err) {
    next(err);
  }
}

module.exports = { getCart, addCart, updateQty, removeCart };