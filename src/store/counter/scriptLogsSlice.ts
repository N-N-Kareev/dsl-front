import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

export interface Log {
  streamType: string;
  content: string;
  timestamp: string;
}

export interface LogsData {
  content: Log[];
  totalElements: number;
}

export const scriptLogsSlice = createSlice({
  name: "scriptLogs",
  initialState: initialState.scriptLogs,
  reducers: {
    scriptLogsGet: (state, action: PayloadAction<LogsData>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    scriptLogsSet: (state, action: PayloadAction<Log>) => {
      state.content = [action.payload, ...(state.content || [])];
      state.totalElements = state.totalElements + 1;
    },
  },
});

export const { scriptLogsGet, scriptLogsSet } = scriptLogsSlice.actions;
