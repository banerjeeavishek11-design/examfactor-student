/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notiHomeWorkDetails: [],
};

const notiHomeWorkDataSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setNotiHomeWorkData(state, action) {
      state.notiHomeWorkDetails = action.payload;
    },
  },
});

export const { setNotiHomeWorkData } = notiHomeWorkDataSlice.actions;

export default notiHomeWorkDataSlice.reducer;
