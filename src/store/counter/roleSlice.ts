import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Access {
  id: string;
  access: string;
}

export interface Role {
  id: string;
  name: string;
  superAccess: boolean;
  departmentAccess: boolean;
  dashboardAccess: boolean;
  departmentDataAccess: Access[];
  dashboardDataAccess: Access[];
  widgetDataAccess: Access[];
}

export const roleSlice = createSlice({
  name: 'role',
  initialState: initialState.role,
  reducers: {
    getRoleReducer: (state, action: PayloadAction<Role>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    updateRoleReducer: (state, action: PayloadAction<Role>) => {
      const { payload } = action;
      return (state = { ...payload });
    }
  }
});

export const { getRoleReducer, updateRoleReducer } = roleSlice.actions;
