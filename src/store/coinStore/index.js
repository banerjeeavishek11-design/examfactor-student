import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  coinContainer: [],
};

const coinSlice = createSlice({
  name: 'getCoin',
  initialState,
  reducers: {
    storeAllCoin(state, action) {
      state.coinContainer = action.payload;
    },
  },
});

export const { storeAllCoin } = coinSlice.actions;

export default coinSlice.reducer;
