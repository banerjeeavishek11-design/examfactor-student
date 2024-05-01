/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  filterHomeWorkDetails: [],
};

const filterHomeWorkSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setFilterHomeWork(state, action) {
      // console.log('filter action.payload', action.payload);
      state.filterHomeWorkDetails = action.payload;
    },
  },
});

// console.log("chapterDetailsSlice", chapterDetailsSlice);

export const { setFilterHomeWork } = filterHomeWorkSlice.actions;

export default filterHomeWorkSlice.reducer;
