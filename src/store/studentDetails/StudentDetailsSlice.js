/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedSubName: [],
};

const studentDetailsSlice = createSlice({
  name: 'selectedSubName',
  initialState,
  reducers: {
    setSubjectName(state, action) {
      state.selectedSubName = action.payload;
    },
  },
});

export const { selectedSubName } = studentDetailsSlice.actions;

export default studentDetailsSlice.reducer;
