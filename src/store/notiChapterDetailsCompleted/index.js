/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notiChapterDetailsCompleted: [],
  loadingNotiCompleted: true,
};

const notiChapterDetailsCompletedSlice = createSlice({
  name: 'notiChapterDetailsCompleted',
  initialState,
  reducers: {
    setNotiChapterDetailsCompleted(state, action) {
      state.notiChapterDetailsCompleted = action.payload;
    },
    loadingNotiCompleted(state, action) {
      state.loadingNotiCompleted = action.payload;
    },
  },
});

// console.log("chapterDetailsSlice", chapterDetailsSlice);

export const { setNotiChapterDetailsCompleted, loadingNotiCompleted } =
  notiChapterDetailsCompletedSlice.actions;

export default notiChapterDetailsCompletedSlice.reducer;
