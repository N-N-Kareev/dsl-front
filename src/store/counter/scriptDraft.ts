import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface ScriptDraft {
  draftId: string;
  lastModifiedTimestamp: string;
  createdTimestamp: string;
  name?: string;
  groupId: string;
  sourceId: string
}

export const scriptDraftSlice = createSlice({
  name: 'scriptDraft',
  initialState: initialState.scriptDraft,
  reducers: {
    scriptDraftCreate: (
      state,
      action: PayloadAction<ScriptDraft>
    ): ScriptDraft => {
      const { payload } = action;
      return (state = payload);
    }
  }
});

export const { scriptDraftCreate } = scriptDraftSlice.actions;
