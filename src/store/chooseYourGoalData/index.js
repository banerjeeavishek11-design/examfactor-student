import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  chooseYourGoalDataContainer: [],
};

const chooseYourGoalDataSlice = createSlice({
  name: 'chooseYourGoal',
  initialState,
  reducers: {
    showChooseYourGoalData(state, action) {
      state.chooseYourGoalDataContainer = action.payload;
    },
  },
});

export const { showChooseYourGoalData } = chooseYourGoalDataSlice.actions;

export default chooseYourGoalDataSlice.reducer;
