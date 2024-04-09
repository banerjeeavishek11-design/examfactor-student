import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profileDetailsContainer: [],
};

const profileDetailsSlice = createSlice({
  name: 'profileDetails',
  initialState,
  reducers: {
    showProfileDetails(state, action) {
      state.profileDetailsContainer = action.payload;
    },
  },
});

export const { showProfileDetails } = profileDetailsSlice.actions;

export default profileDetailsSlice.reducer;
