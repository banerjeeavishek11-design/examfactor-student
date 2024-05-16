/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notiChapterDetailsCompleted: [],
};

const notiChapterDetailsCompletedSlice = createSlice({
  name: 'notiChapterDetailsCompleted',
  initialState,
  reducers: {
    setNotiChapterDetailsCompleted(state, action) {
      state.notiChapterDetailsCompleted = action.payload;
    },
  },
});

// console.log("chapterDetailsSlice", chapterDetailsSlice);

export const { setNotiChapterDetailsCompleted } = notiChapterDetailsCompletedSlice.actions;

export default notiChapterDetailsCompletedSlice.reducer;
