import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

export interface ScriptOne {
  id: string;
  name: string;
  content: string;
  imageStatus: string;
  containerStatus: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  lastModifiedByName: string;
  createdByName: string;
  fileVersion: string;
  groupId: string;
  description?: string;
  instanceId: string | null;
}

export interface ScriptAction {
  id: string;
  containerStatus: string;
  instanceId: string | null;
}

export const scriptOneSlice = createSlice({
  name: "scriptOne",
  initialState: initialState.scriptOne,
  reducers: {
    scriptOneGet: (state, action: PayloadAction<ScriptOne>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    scriptOneStart: (state, action: PayloadAction<ScriptAction>) => {
      const { payload } = action;
      state.containerStatus = payload.containerStatus;
      state.instanceId = payload.instanceId;
    },
    scriptOnePause: (state, action: PayloadAction<ScriptAction>) => {
      const { payload } = action;
      state.containerStatus = payload.containerStatus;
    },
    scriptOneStop: (state, action: PayloadAction<ScriptAction>) => {
      const { payload } = action;
      state.containerStatus = payload.containerStatus;
    },
    scriptOneReset: (state) => {
      return (state = {} as ScriptOne);
    },
  },
});

export const {
  scriptOneGet,
  scriptOneStart,
  scriptOnePause,
  scriptOneStop,
  scriptOneReset,
} = scriptOneSlice.actions;
