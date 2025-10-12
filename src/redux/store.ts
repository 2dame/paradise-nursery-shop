import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import wishlistReducer from './wishlistSlice';

const CART_LS_KEY = 'paradise_cart_v1';
const WISHLIST_LS_KEY = 'paradise_wishlist_v1';

function loadState(key: string) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : undefined;
  } catch {
    console.warn(`Corrupt localStorage entry for ${key} — resetting`);
    localStorage.removeItem(key);
    return undefined;
  }
}

const preloadedState = {
  cart: loadState(CART_LS_KEY) ?? undefined,
  wishlist: loadState(WISHLIST_LS_KEY) ?? undefined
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
    localStorage.setItem(CART_LS_KEY, JSON.stringify(cart));
    localStorage.setItem(WISHLIST_LS_KEY, JSON.stringify(wishlist));
  } catch {
    // no-op on storage errors
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
