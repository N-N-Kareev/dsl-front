import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Log {
  streamType: string;
  content: string;
  timestamp: string;
}

export interface LogsData {
  content: Log[];
  totalElements: 0;
}

export const scriptLogsSlice = createSlice({
  name: 'scriptLogs',
  initialState: initialState.scriptLogs,
  reducers: {
    scriptLogsGet: (state, action: PayloadAction<LogsData>) => {
      const { payload } = action;
      return (state = { ...payload });
    }
  }
});

export const { scriptLogsGet } = scriptLogsSlice.actions;
