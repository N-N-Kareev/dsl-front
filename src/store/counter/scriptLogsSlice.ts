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
// ДОПИСАТЬ SET_SCRIPT_LOGS для добавления скрипта в стейт!!!!!
// потом возвращаемся в ScriptLogs и вызываем метод этот. тестим скрипт логи на сокетах
export const scriptLogsSlice = createSlice({
  name: "scriptLogs",
  initialState: initialState.scriptLogs,
  reducers: {
    scriptLogsGet: (state, action: PayloadAction<LogsData>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    scriptLogsSet: (state, action: PayloadAction<Log>) => {
      state.content = [...(state.content || []), action.payload];
      state.totalElements = state.totalElements + 1;
    },
  },
});

export const { scriptLogsGet, scriptLogsSet } = scriptLogsSlice.actions;
