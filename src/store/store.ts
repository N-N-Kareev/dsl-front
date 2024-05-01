import { configureStore } from '@reduxjs/toolkit';

import { rootReducer } from './counterSlice';
import { useDispatch } from 'react-redux';
import {usersAPI} from "@/src/store/api/usersAPI";
import {departmentsAPI} from "@/src/store/api/departmentsAPI";
import {dashboardsAPI} from "@/src/store/api/dashboardsAPI";

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(usersAPI.middleware, departmentsAPI.middleware, dashboardsAPI.middleware);
  }
});

export type AppDispatch = typeof store.dispatch;
export type RooteState = ReturnType<typeof store.getState>;
export const useThunkDispatch = () => useDispatch<AppDispatch>();
