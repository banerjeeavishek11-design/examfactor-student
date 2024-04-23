/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  chapterDetails: [],
};

const chapterDetailsSlice = createSlice({
  name: 'chapters',
  initialState,
  reducers: {
    setChapterDetails(state, action) {
      // console.log('action.payload',action.payload);
      state.chapterDetails = action.payload;
    },
  },
});

// console.log("chapterDetailsSlice", chapterDetailsSlice);

export const { setChapterDetails } = chapterDetailsSlice.actions;

export default chapterDetailsSlice.reducer;
