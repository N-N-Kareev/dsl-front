import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';
import { Item } from '@/src/components/AllModals/FilterModal/style';

export interface ScriptLog {
  id: string;
  name: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;

  lastModifiedByName: string;
  createdByName: string;

  imageStatus: string;
  containerStatus: string;

  content: string;
}

export const scriptLogsSlice = createSlice({
  name: 'scriptLogs',
  initialState: initialState.scriptLogs,
  reducers: {
    scriptGetLogsReducer: (state, action: PayloadAction<ScriptLog>) => {
      const { payload } = action;
      return (state = { ...payload });
    }
  }
});

export const { scriptGetLogsReducer } = scriptLogsSlice.actions;
