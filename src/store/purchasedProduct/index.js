import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  purchasedProductContainer: [],
};

const purchasedProductSlice = createSlice({
  name: 'purchasedProduct',
  initialState,
  reducers: {
    showPurchasedProduct(state, action) {
      state.purchasedProductContainer = action.payload;
    },
  },
});

export const { showPurchasedProduct } = purchasedProductSlice.actions;

export default purchasedProductSlice.reducer;
