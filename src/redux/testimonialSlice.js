// src/redux/testimonialSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// async thunk (API call)
export const fetchTestimonials = createAsyncThunk(
  "testimonials/fetchTestimonials",
  async () => {
    const res = await fetch("http://localhost:3000/testimonials");
    return res.json();
  }
);

const testimonialSlice = createSlice({
  name: "testimonials",
  initialState: {
    items: [],
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTestimonials.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTestimonials.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTestimonials.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default testimonialSlice.reducer;
