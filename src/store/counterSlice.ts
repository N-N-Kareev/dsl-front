import { combineReducers } from '@reduxjs/toolkit';
import { companySlice } from './counter/companySlice';
import { userSlice } from './counter/userSlice';
import { departmentSlice } from './counter/departmentsSlice';
import { dashboardsSlice } from './counter/dashboardsSlice';

export const rootReducer = combineReducers({
  company: companySlice.reducer,
  user: userSlice.reducer,
  departments: departmentSlice.reducer,
  dashboards: dashboardsSlice.reducer
});
