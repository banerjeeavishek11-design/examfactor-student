import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  coinHistoryContainer: [],
};

const receiveCoinHistorySlice = createSlice({
  name: 'coinHistory',
  initialState,
  reducers: {
    storeReceiveCoinHistoryDetails(state, action) {
      state.coinContainer = action.payload;
    },
  },
});

export const { storeReceiveCoinHistoryDetails } = receiveCoinHistorySlice.actions;

export default receiveCoinHistorySlice.reducer;
