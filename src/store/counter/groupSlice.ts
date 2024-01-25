import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Group {
  id: string;
  name: string;
}

export interface GroupData {
  content: Group[];
}

export const groupsSlice = createSlice({
  name: 'groups',
  initialState: initialState.groups,
  reducers: {
    getGroupsReducer: (state, action: PayloadAction<GroupData>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    createGroupReducer: (state, action: PayloadAction<Group>) => {
      state.content.push(action.payload);
    }
  }
});

export const { getGroupsReducer, createGroupReducer } = groupsSlice.actions;
