// src/redux/newsletterSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// email subscribe API call
export const subscribeNewsletter = createAsyncThunk(
  "newsletter/subscribe",
  async (email) => {
    const res = await fetch("http://localhost:3000/newsletter", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });
    return res.json();
  }
);

const newsletterSlice = createSlice({
  name: "newsletter",
  initialState: {
    subscribers: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(subscribeNewsletter.pending, (state) => {
        state.status = "loading";
      })
      .addCase(subscribeNewsletter.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.subscribers.push(action.payload);
      })
      .addCase(subscribeNewsletter.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default newsletterSlice.reducer;
