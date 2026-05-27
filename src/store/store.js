import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice.js";
import moduleReducer from "./slices/moduleSlice.js";
import quizReducer from "./slices/quizSlice.js";
import adminReducer from "./slices/adminSlice.js";

const store = configureStore({
  reducer: {
    auth: authReducer,
    modules: moduleReducer,
    quiz: quizReducer,
    admin: adminReducer,
    // Add more slices here as you build:
    // modules:  moduleReducer,
    // quiz:     quizReducer,
    // progress: progressReducer,
  },
  devTools: import.meta.env.DEV, // Redux DevTools only in development
});

export default store;
