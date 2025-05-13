import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

export interface Instance {
  id: string;
  executionType: string;
  schedulerEnabled: boolean;
  fixedMinutes: number;
  cron: string;
}

export interface ScriptInstances {
  content: Instance[];
}

export const scriptInstancesSlice = createSlice({
  name: "scriptInstances",
  initialState: initialState.scriptInstances,
  reducers: {
    getScriptInstances: (_state, action: PayloadAction<ScriptInstances>) => {
      return action.payload;
    },
  },
});

export const { getScriptInstances } = scriptInstancesSlice.actions;
