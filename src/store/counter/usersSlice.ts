import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  roleId: string;
  roleName: string;
  createdTimestamp?: string;
}

export interface UsersData {
  totalElements: number;
  content: User[];
}

export const usersSlice = createSlice({
  name: 'users',
  initialState: initialState.users,
  reducers: {
    usersGet: (state, action: PayloadAction<UsersData>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    specificUserUpdate: (state, action: PayloadAction<User>) => {
      const { payload } = action;

      state.content[
        state.content.findIndex((userItem) => userItem.id === action.payload.id)
      ] = payload;
    }
  }
});

export const { usersGet, specificUserUpdate } = usersSlice.actions;
