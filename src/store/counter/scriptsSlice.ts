import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

export interface ScriptInterface {
  id: string;
  name: string;
  imageStatus: string;
  containerStatus: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  lastModifiedByName: string;
  createdByName: string;
  fileVersion: string;
  logoUrl: string;
  groupId: string;
  groupName: string;
  // instanceId?: string;
}

export interface ScriptAction {
  id: string;
  containerStatus: string;
  // instanceId?: string;
}

export interface ScriptsData {
  totalElements: number;
  content: ScriptInterface[];
}

export const scriptsSlice = createSlice({
  name: "scripts",
  initialState: initialState.scripts,
  reducers: {
    scriptsGet: (state, action: PayloadAction<ScriptsData>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    scriptStart: (state, action: PayloadAction<ScriptAction>) => {
      const { payload } = action;
      state.content = state.content.map((script: ScriptInterface) => {
        if (script.id === payload.id) {
          return {
            ...script,
            containerStatus: payload.containerStatus,
          };
        }
        return script;
      });
    },
    scriptPause: (state, action: PayloadAction<ScriptAction>) => {
      const { payload } = action;
      state.content = state.content.map((script: ScriptInterface) => {
        if (script.id === payload.id) {
          return {
            ...script,
            containerStatus: payload.containerStatus,
          };
        }
        return script;
      });
    },
    scriptStop: (state, action: PayloadAction<ScriptAction>) => {
      const { payload } = action;
      state.content = state.content.map((script: ScriptInterface) => {
        if (script.id === payload.id) {
          return {
            ...script,
            containerStatus: payload.containerStatus,
          };
        }
        return script;
      });
    },
  },
});

export const { scriptsGet, scriptStart, scriptPause, scriptStop } =
  scriptsSlice.actions;
