import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./appSlice";
import dietPlanReducer from "./dietPlanSlice";
import testimonialReducer from "./testimonialSlice";
import newsletterReducer from "./newsletterSlice";

const store = configureStore({
  reducer: {
    app: appReducer,
    dietPlan: dietPlanReducer,
    testimonials: testimonialReducer,
    newsletter: newsletterReducer,
  },
});

export default store;
