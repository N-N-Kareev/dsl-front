import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';
import { Role } from './roleSlice';


export const userRoleSlice = createSlice({
  name: 'userRole',
  initialState: initialState.userRole,
  reducers: {
    getUserRoleReducer: (state, action: PayloadAction<Role>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    updateUserRoleReducer: (state, action: PayloadAction<Role>) => {
      const { payload } = action;
      return (state = { ...payload });
    }
  }
});

export const { getUserRoleReducer, updateUserRoleReducer } = userRoleSlice.actions;
