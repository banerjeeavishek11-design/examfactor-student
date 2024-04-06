import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  productsDataContainer: [],
};

const productsDataSlice = createSlice({
  name: 'productData',
  initialState,
  reducers: {
    showProductsData(state, action) {
      state.productsDataContainer = action.payload;
    },
  },
});

export const { showProductsData } = productsDataSlice.actions;

export default productsDataSlice.reducer;
