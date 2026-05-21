import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice.js";

const store = configureStore({
  reducer: {
    auth: authReducer,
    // Add more slices here as you build:
    // modules:  moduleReducer,
    // quiz:     quizReducer,
    // progress: progressReducer,
  },
  devTools: import.meta.env.DEV,   // Redux DevTools only in development
});

export default store;
