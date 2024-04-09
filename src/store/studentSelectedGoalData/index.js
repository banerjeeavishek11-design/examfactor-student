import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  chooseMyGoalDataContainer: [],
};

const myGoalDataSlice = createSlice({
  name: 'myGoalData',
  initialState,
  reducers: {
    showStudentSelectedGoalData(state, action) {
      state.chooseMyGoalDataContainer = action.payload;
    },
  },
});

export const { showStudentSelectedGoalData } = myGoalDataSlice.actions;

export default myGoalDataSlice.reducer;
