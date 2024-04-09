// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//     chooseYourGoalDataContainer: []
// };

// const chooseYourGoalDataSlice = createSlice({
//     name: 'chooseYourGoal',
//     initialState,
//     reducers: {
//         showChooseYourGoalData(state, action) {
//             state.chooseYourGoalDataContainer = action.payload
//         }
//     }
// })

// export const { showChooseYourGoalData } = chooseYourGoalDataSlice.actions;

// export default chooseYourGoalDataSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  getAssessmentSubmitData: [],
  viewReportDetails: [],
};

const assessmentSubmitDataAfterSubmitSlice = createSlice({
  name: 'assessmentSubmitData',
  initialState,
  reducers: {
    storeAssessmentSubmitData(state, action) {
      state.getAssessmentSubmitData = action.payload;
    },
  },
});

// const viewReportDetailsSlice = createSlice({
//   name: "viewReportData",
//   initialState,
//   reducers: {
//     storeViewReportDetailsData(state, action) {
//       state.viewReportDetails = action.payload;
//     },
//   },
// });

export const { storeAssessmentSubmitData, storeViewReportDetailsData } =
  assessmentSubmitDataAfterSubmitSlice.actions;

export default assessmentSubmitDataAfterSubmitSlice.reducer;
