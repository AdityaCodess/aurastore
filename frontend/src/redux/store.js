// frontend/src/redux/store.js
import { legacy_createStore as createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { productsReducer } from './products';
import cartReducer from './cart';
import wishlistReducer from './wishlist';
import toastReducer from './toast';

const rootReducer = combineReducers({
  products: productsReducer,
  cart: cartReducer,
  wishlist: wishlistReducer,
  toast: toastReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;