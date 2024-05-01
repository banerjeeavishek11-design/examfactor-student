/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  chapterCompleted: [],
};

const chapterDetailsCompletedSlice = createSlice({
  name: 'chaptersCompleted',
  initialState,
  reducers: {
    setChapterCompletedDetails(state, action) {
      // console.log('action.payload', action.payload);
      state.chapterCompleted = action.payload;
    },
  },
});

export const { setChapterCompletedDetails } = chapterDetailsCompletedSlice.actions;

export default chapterDetailsCompletedSlice.reducer;
