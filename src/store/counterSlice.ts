import { combineReducers } from '@reduxjs/toolkit';
import { companySlice } from './counter/companySlice';

export const rootReducer = combineReducers({
  company: companySlice.reducer
});
