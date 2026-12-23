// frontend/src/utils/api.js
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

// Products
export const getProducts = () => request('/products');
export const getCategories = () => request('/products/categories');
export const getByCategory = (cat) =>
  request(`/products/${encodeURIComponent(cat)}`);
export const getProduct = (id) => request(`/products/id/${id}`);

// Cart
export const getCart = () => request('/cart');
export const postCart = (product, qty = 1) =>
  request('/api/cart', {
    method: 'POST',
    body: JSON.stringify({
      productId: product.id ?? product.productId,
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
      qty,
    }),
  });
export const patchCartQty = (productId, qty) =>
  request(`/api/cart/${productId}`, {
    method: 'PATCH',
    body: JSON.stringify({ qty }),
  });
export const deleteCart = (productId) =>
  request(`/api/cart/${productId}`, { method: 'DELETE' });

// Favorites (Wishlist)
export const getFavorites = () => request('/favorites');
export const postFavorite = (product) =>
  request('/api/favorites', {
    method: 'POST',
    body: JSON.stringify({
      productId: product.id ?? product.productId,
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
      rating: product.rating,
    }),
  });
export const deleteFavorite = (productId) =>
  request(`/api/favorites/${productId}`, { method: 'DELETE' });