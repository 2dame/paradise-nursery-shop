import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import { Product } from '@/data/products';
import { RootState } from './store';

interface WishlistState {
  byId: Record<string, Product>;
  ids: string[];
}

const initialState: WishlistState = { byId: {}, ids: [] };

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlistItem(state, action: PayloadAction<Product>) {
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

// Selectors
const selectWishlist = (state: RootState) => state.wishlist;
export const selectWishlistIds = createSelector(selectWishlist, w => w.ids);
export const selectWishlistById = createSelector(selectWishlist, w => w.byId);

export const selectWishlistItemsArray = createSelector(
  [selectWishlistIds, selectWishlistById],
  (ids, byId) => ids.map(id => byId[id])
);

export const selectWishlistCount = createSelector(selectWishlistIds, ids => ids.length);

export const makeSelectIsOnWishlist = (id: string) =>
  createSelector(selectWishlistById, byId => !!byId[id]);

export default wishlistSlice.reducer;
