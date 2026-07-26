import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./uiSlice";
import authReducer from "./authSlice";
import applicationsReducer from "./applicationsSlice";
import { loginApi } from "../apis/loginApi";
import { tasksApi } from "../apis/tasksApi";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authReducer,
    applications: applicationsReducer,
    [loginApi.reducerPath]: loginApi.reducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loginApi.middleware, tasksApi.middleware),
});