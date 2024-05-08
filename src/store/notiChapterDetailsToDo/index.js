/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notiChapterDetailsToDo: [],
};

const notiChapterDetailsToDoSlice = createSlice({
  name: 'notiChapterDetailsToDo',
  initialState,
  reducers: {
    setNotiChapterDetailsToDo(state, action) {
      state.notiChapterDetailsToDo = action.payload;
    },
  },
});
export const { setNotiChapterDetailsToDo } = notiChapterDetailsToDoSlice.actions;

export default notiChapterDetailsToDoSlice.reducer;
