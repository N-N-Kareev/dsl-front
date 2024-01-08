import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Company {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  logoUrl?: string;
}

export const companySlice = createSlice({
  name: 'company',
  initialState: initialState.company,
  reducers: {
    companyGet: (state, action: PayloadAction<Company>): Company => {
      const { payload } = action;
      return (state = payload);
    },
    addCompany: (state, action: PayloadAction<Company>): Company => {
      const { payload } = action;
      return (state = payload);
    }
  }
});

export const { companyGet, addCompany } = companySlice.actions;
