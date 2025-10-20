// Redux store configuration

import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import wishlistReducer from './wishlistSlice';

const CART_KEY = 'paradise_cart';
const WISHLIST_KEY = 'paradise_wishlist';

function loadState(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : undefined;
  } catch {
    localStorage.removeItem(key);
    return undefined;
  }
}

const preloadedState = {
  cart: loadState(CART_KEY),
  wishlist: loadState(WISHLIST_KEY)
};

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer
  },
  preloadedState
});

store.subscribe(() => {
  try {
    const { cart, wishlist } = store.getState();
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  } catch (error) {
    console.error('Failed to save state:', error);
  }
});

