/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedSubName: [],
  studentId: '',
};

const studentDetailsSlice = createSlice({
  name: 'selectedSubName',
  initialState,
  reducers: {
    setSubjectName(state, action) {
      state.selectedSubName = action.payload.selectedSubName;
      state.studentId = action.payload.studentId;
    },
  },
});

export const { selectedSubName } = studentDetailsSlice.actions;

export default studentDetailsSlice.reducer;
