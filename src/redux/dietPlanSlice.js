// src/redux/dietPlanSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchDietPlans = createAsyncThunk(
  "dietPlan/fetchDietPlans",
  async () => {
    const res = await fetch("http://localhost:3000/dietPlans");
    return await res.json();
  }
);

const initialState = {
  plans: [],
  loading: false,
};

const dietPlanSlice = createSlice({
  name: "dietPlan",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDietPlans.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDietPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.plans = action.payload;
      });
  },
});

export default dietPlanSlice.reducer;
