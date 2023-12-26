import { combineReducers } from '@reduxjs/toolkit';
import { companySlice } from './counter/companySlice';
import { userSlice } from './counter/userSlice';
import { departmentSlice } from './counter/departmentsSlice';

export const rootReducer = combineReducers({
  company: companySlice.reducer,
  user: userSlice.reducer,
  departments: departmentSlice.reducer
});
