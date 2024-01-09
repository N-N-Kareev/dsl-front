import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Role {
  id: string;
  name: string;
}

export interface RolesData {
  content: Role[];
}

export const rolesSlice = createSlice({
  name: 'roles',
  initialState: initialState.roles,
  reducers: {
    rolesGet: (state, action: PayloadAction<RolesData>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    addRole: (state, action: PayloadAction<Role>) => {
      const { payload } = action;
      state.content.push(payload);
    }
  }
});

export const { rolesGet, addRole } = rolesSlice.actions;
