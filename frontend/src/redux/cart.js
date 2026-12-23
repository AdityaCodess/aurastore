// frontend/src/redux/cart.js
import { getCart, postCart, patchCartQty, deleteCart } from '../utils/api';
import { showToast } from './toast';

const SET_CART = 'cart/SET';

const normalize = (item) => ({
  ...item,
  id: item.productId ?? item.id,
});

export const fetchCart = () => async (dispatch) => {
  try {
    const items = await getCart();
    dispatch({ type: SET_CART, payload: items.map(normalize) });
  } catch (err) {
    console.error('Failed to load cart:', err.message);
  }
};

export const addCart = (product, qty = 1) => async (dispatch) => {
  try {
    const res = await postCart(product, qty);
    dispatch(fetchCart());
    dispatch(showToast(res.message || 'Product added to cart'));
  } catch (err) {
    dispatch(showToast(err.message || 'Failed to add to cart', 'error'));
  }
};

export const setQty = (productId, qty) => async (dispatch) => {
  const safeQty = Math.max(1, Number(qty));
  try {
    await patchCartQty(productId, safeQty);
    dispatch(fetchCart());
  } catch (err) {
    dispatch(showToast(err.message || 'Failed to update quantity', 'error'));
  }
};

export const removeCart = (productId) => async (dispatch) => {
  try {
    await deleteCart(productId);
    dispatch(fetchCart());
    dispatch(showToast('Product removed from cart'));
  } catch (err) {
    dispatch(showToast(err.message || 'Failed to remove from cart', 'error'));
  }
};

const initialState = { items: [] };

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CART:
      return { ...state, items: action.payload };
    default:
      return state;
  }
}