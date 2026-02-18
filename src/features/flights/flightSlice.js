import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: {},
  booking: {},
};

const flightSlice = createSlice({
  name: "flights",
  initialState,
  reducers: {
    saveSearch(state, action) {
      state.search = action.payload;
    },
    saveBooking(state, action) {
      state.booking = action.payload;
    },
    reset(state) {
      state.search = {};
      state.booking = {};
    },
  },
});

export const { saveSearch, saveBooking, reset } = flightSlice.actions;
export default flightSlice.reducer;
