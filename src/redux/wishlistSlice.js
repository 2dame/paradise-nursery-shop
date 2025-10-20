// Wishlist slice for Redux store

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  byId: {},
  ids: []
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlistItem(state, action) {
      const product = action.payload;
      
      if (state.byId[product.id]) {
        delete state.byId[product.id];
        state.ids = state.ids.filter(id => id !== product.id);
      } else {
        state.byId[product.id] = product;
        state.ids.push(product.id);
      }
    },
    clearWishlist(state) {
      state.byId = {};
      state.ids = [];
    }
  }
});

export const { toggleWishlistItem, clearWishlist } = wishlistSlice.actions;

export const selectWishlistItems = (state) => {
  return state.wishlist.ids.map(id => state.wishlist.byId[id]);
};

export const selectWishlistCount = (state) => {
  return state.wishlist.ids.length;
};

export const selectIsOnWishlist = (state, productId) => {
  return !!state.wishlist.byId[productId];
};

export default wishlistSlice.reducer;

