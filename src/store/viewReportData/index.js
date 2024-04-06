import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  viewReportContainer: [],
};

const viewReportSlice = createSlice({
  name: 'viewReport',
  initialState,
  reducers: {
    showViewReport(state, action) {
      state.viewReportContainer = action.payload;
    },
  },
});

export const { showViewReport } = viewReportSlice.actions;

export default viewReportSlice.reducer;
