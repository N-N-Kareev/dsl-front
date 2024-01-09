import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface UserDraft {
  draftId: string;
  sourceId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  roleId: string;
}

export const userDraftSlice = createSlice({
  name: 'userDraft',
  initialState: initialState.userDraft,
  reducers: {
    userDraftCreate: (state, action: PayloadAction<UserDraft>): UserDraft => {
      const { payload } = action;
      return (state = payload);
    },
    userDraftGet: (state, action: PayloadAction<UserDraft>): UserDraft => {
      const { payload } = action;
      return (state = payload);
    }
  }
});

export const { userDraftCreate, userDraftGet } = userDraftSlice.actions;
