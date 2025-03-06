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

export interface ScriptStatus {
  scriptId: string;
  scriptInstanceId: string;
  containerStatus: string;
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
      // state.containerStatus = payload.containerStatus;
      // state.instanceId = payload.instanceId;
    },
    scriptOnePause: (state, action: PayloadAction<ScriptAction>) => {
      const { payload } = action;
      if (state.containerStatus) {
        state.containerStatus = payload.containerStatus;
      }
    },
    scriptOneStop: (state, action: PayloadAction<ScriptAction>) => {
      const { payload } = action;
      state.containerStatus = payload.containerStatus;
    },
    scriptOneReset: (state) => {
      return (state = {} as ScriptOne);
    },
    scriptOneUpdStatus: (state, action: PayloadAction<ScriptStatus>) => {
      const { payload } = action;
      console.log("UpdStatus", payload.containerStatus);
      state.containerStatus = payload.containerStatus;
    },
  },
});

export const {
  scriptOneGet,
  scriptOneStart,
  scriptOnePause,
  scriptOneStop,
  scriptOneReset,
  scriptOneUpdStatus,
} = scriptOneSlice.actions;
