import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface User {
  id: string;
  companyId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  roleId: string;
  logoUrl?: string;
}

export const userSlice = createSlice({
  name: 'user',
  initialState: initialState.user,
  reducers: {
    userGet: (state, action: PayloadAction<User>): User => {
      const { payload } = action;
      return (state = payload);
    }
  }
});

export const { userGet } = userSlice.actions;
