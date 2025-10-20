// Cart slice for Redux store

import { createSlice } from '@reduxjs/toolkit';

const MAX_QTY = 99;

const initialState = {
  byId: {},
  ids: []
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.byId[product.id];
      
      if (existing) {
        existing.qty = Math.min(MAX_QTY, existing.qty + 1);
      } else {
        state.byId[product.id] = { ...product, qty: 1 };
        state.ids.push(product.id);
      }
    },
    removeFromCart(state, action) {
      const id = action.payload;
      if (!state.byId[id]) return;
      delete state.byId[id];
      state.ids = state.ids.filter(x => x !== id);
    },
    increment(state, action) {
      const item = state.byId[action.payload];
      if (!item) return;
      item.qty = Math.min(MAX_QTY, item.qty + 1);
    },
    decrement(state, action) {
      const item = state.byId[action.payload];
      if (!item) return;
      
      if (item.qty <= 1) {
        delete state.byId[action.payload];
        state.ids = state.ids.filter(x => x !== action.payload);
      } else {
        item.qty -= 1;
      }
    },
    setQty(state, action) {
      const { id, qty } = action.payload;
      const item = state.byId[id];
      if (!item) return;
      
      const q = Math.max(0, Math.min(MAX_QTY, Number(qty) || 0));
      if (q === 0) {
        delete state.byId[id];
        state.ids = state.ids.filter(x => x !== id);
      } else {
        item.qty = q;
      }
    },
    clearCart(state) {
      state.byId = {};
      state.ids = [];
    }
  }
});

export const { addToCart, removeFromCart, increment, decrement, setQty, clearCart } = cartSlice.actions;

export const selectCartItems = (state) => {
  return state.cart.ids.map(id => state.cart.byId[id]);
};

export const selectCartCount = (state) => {
  return state.cart.ids.reduce((total, id) => total + state.cart.byId[id].qty, 0);
};

export const selectCartSubtotal = (state) => {
  return state.cart.ids.reduce((sum, id) => {
    const item = state.cart.byId[id];
    return sum + (item.priceCents * item.qty);
  }, 0);
};

export const selectIsInCart = (state, productId) => {
  return !!state.cart.byId[productId];
};

export default cartSlice.reducer;

