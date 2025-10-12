import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import { Product } from '@/data/products';
import { RootState } from './store';

const MAX_QTY = 99;

interface CartItem extends Product {
  qty: number;
}

interface CartState {
  byId: Record<string, CartItem>;
  ids: string[];
}

const initialState: CartState = { byId: {}, ids: [] };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const product = action.payload;
      const existing = state.byId[product.id];
      
      if (existing) {
        existing.qty = Math.min(MAX_QTY, existing.qty + 1);
      } else {
        state.byId[product.id] = { ...product, qty: 1 };
        state.ids.push(product.id);
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (!state.byId[id]) return;
      delete state.byId[id];
      state.ids = state.ids.filter(x => x !== id);
    },
    increment(state, action: PayloadAction<string>) {
      const item = state.byId[action.payload];
      if (!item) return;
      item.qty = Math.min(MAX_QTY, item.qty + 1);
    },
    decrement(state, action: PayloadAction<string>) {
      const item = state.byId[action.payload];
      if (!item) return;
      
      if (item.qty <= 1) {
        delete state.byId[action.payload];
        state.ids = state.ids.filter(x => x !== action.payload);
      } else {
        item.qty -= 1;
      }
    },
    setQty(state, action: PayloadAction<{ id: string; qty: number }>) {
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

// Selectors
export const selectCartState = (state: RootState) => state.cart;
export const selectCartIds = createSelector(selectCartState, c => c.ids);
export const selectCartById = createSelector(selectCartState, c => c.byId);

export const selectCartItemsArray = createSelector(
  [selectCartIds, selectCartById],
  (ids, byId) => ids.map(id => byId[id])
);

export const selectCartCount = createSelector(
  [selectCartItemsArray],
  items => items.reduce((n, i) => n + i.qty, 0)
);

export const selectCartSubtotalCents = createSelector(
  [selectCartItemsArray],
  items => items.reduce((sum, i) => sum + i.priceCents * i.qty, 0)
);

export default cartSlice.reducer;
