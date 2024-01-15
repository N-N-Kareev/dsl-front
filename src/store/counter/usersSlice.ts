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

export interface SpecificUserPayload {
  firstName: string;
  lastName: string;
  roleId: string;
  roleName: string;
  userIterator: number;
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
      // console.log(action);
      const { payload } = action;

      console.log(state.content[0]);

      state.content.map((userItem) => {
        console.log(userItem);
      });

      // console.log(state.content);
      // console.log(
      //   state.content.findIndex((user) => {
      //     user.id == payload.id;
      //   })
      // );

      // state.content[
      //   state.content.findIndex((user) => {
      //     user.id === payload.id;
      //   })
      // ] = payload;
    }
  }
});

export const { usersGet, specificUserUpdate } = usersSlice.actions;
