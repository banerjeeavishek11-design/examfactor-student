import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  subscriptionPlanContainer: [],
};

const plansSlice = createSlice({
  name: 'paymentPlan',
  initialState,
  reducers: {
    showPlan(state, action) {
      state.productsDataContainer = action.payload;
    },
  },
});

export const { showPlan } = plansSlice.actions;

export default plansSlice.reducer;
