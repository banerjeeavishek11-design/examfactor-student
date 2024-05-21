/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notiChapterDetailsToDo: [],
  loadingNotiTodo: true,
};

const notiChapterDetailsToDoSlice = createSlice({
  name: 'notiChapterDetailsToDo',
  initialState,
  reducers: {
    setNotiChapterDetailsToDo(state, action) {
      state.notiChapterDetailsToDo = action.payload;
    },
    loadingNotiTodo(state, action) {
      state.loadingNotiTodo = action.payload;
    },
  },
});
export const { setNotiChapterDetailsToDo, loadingNotiTodo } = notiChapterDetailsToDoSlice.actions;

export default notiChapterDetailsToDoSlice.reducer;
