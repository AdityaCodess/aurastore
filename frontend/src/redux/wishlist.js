// frontend/src/redux/wishlist.js
import { getFavorites, postFavorite, deleteFavorite } from '../utils/api';
import { showToast } from './toast';

const SET_WISH = 'wishlist/SET';

const normalize = (item) => ({
  ...item,
  id: item.productId ?? item.id,
});

export const fetchWishlist = () => async (dispatch) => {
  try {
    const items = await getFavorites();
    dispatch({ type: SET_WISH, payload: items.map(normalize) });
  } catch (err) {
    console.error('Failed to load favorites:', err.message);
  }
};

export const toggleWish = (product) => async (dispatch, getState) => {
  const pid = product.id ?? product.productId;
  const exists = getState().wishlist.items.some((i) => i.id === pid);

  try {
    if (exists) {
      await deleteFavorite(pid);
      dispatch(showToast('Removed from favourites'));
    } else {
      const res = await postFavorite(product);
      dispatch(showToast(res.message || 'Product added to favourites'));
    }
    dispatch(fetchWishlist());
  } catch (err) {
    dispatch(showToast(err.message || 'Failed to update favourites', 'error'));
  }
};

export const removeWish = (productId) => async (dispatch) => {
  try {
    await deleteFavorite(productId);
    dispatch(fetchWishlist());
    dispatch(showToast('Removed from favourites'));
  } catch (err) {
    dispatch(showToast(err.message || 'Failed to remove from favourites', 'error'));
  }
};

const initialState = { items: [] };

export default function wishlistReducer(state = initialState, action) {
  switch (action.type) {
    case SET_WISH:
      return { ...state, items: action.payload };
    default:
      return state;
  }
}