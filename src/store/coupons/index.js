import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  couponDetails: null,
};

const couponSlice = createSlice({
  name: 'coupon',
  initialState,
  reducers: {
    setSelectedCoupon(state, action) {
      state.couponDetails = action.payload;
    },
  },
});

export const { setSelectedCoupon } = couponSlice.actions;

export default couponSlice.reducer;
