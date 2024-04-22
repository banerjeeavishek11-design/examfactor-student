/* eslint-disable prettier/prettier */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loginalldetails: [],
};

const loginAllDetailsSlice = createSlice({
  name: 'details',
  initialState,
  reducers: {
    setloginalldetails(state, action) {
      console.log('action.payload', action.payload)
      state.loginalldetails = action.payload;
    },
  },
});

export const { setloginalldetails } = loginAllDetailsSlice.actions;

export default loginAllDetailsSlice.reducer;


// import { createSlice } from '@reduxjs/toolkit';

// const initialState = {
//   categoryId: null,
//   gradeId: null,
//   gradeLevel: null,
//   orgId: null,
//   sectionTag: null,
//   selectedSubjects: null,
// };

// const loginAllDetailsSlice = createSlice({
//   name: 'user',
//   initialState,
//   reducers: {
//     showloginAllDetails(state, action) {
//       const { categoryId, gradeId, gradeLevel, orgId ,sectionTag , selectedSubjects } = action.payload;
//       state.categoryId = categoryId;
//       state.gradeId = gradeId;
//       state.gradeLevel = gradeLevel;
//       state.orgId = orgId;
//       state.sectionTag = sectionTag;
//       state.selectedSubjects = selectedSubjects;
//     }
//   }
// });

// export const { showloginAllDetails } = loginAllDetailsSlice.actions;

// export default loginAllDetailsSlice.reducer;
