import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { Instance } from "./instancesSlise";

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
  publicAccess: boolean;
  instances: Instance[]; // Массив инстансов
}

export interface ScriptAction {
  id: string;
  containerStatus: string;
}

export interface ScriptsData {
  totalElements: number;
  content: ScriptInterface[];
}

const initialScriptsState: ScriptsData = {
  totalElements: 0,
  content: [],
};

export const scriptsSlice = createSlice({
  name: "scripts",
  initialState: initialScriptsState,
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
    addInstanceToScript: (
      state,
      action: PayloadAction<{ scriptId: string; instance: Instance }>,
    ) => {
      const { scriptId, instance } = action.payload;

      const script = state.content.find((s) => s.id === scriptId);
      if (!script) return;

      script.instances = script.instances ?? [];
      script.instances.push(instance);
    },
    updateInstanceInScript: (
      state,
      action: PayloadAction<{ scriptId: string; instance: Instance }>,
    ) => {
      const { scriptId, instance } = action.payload;
      const script = state.content.find((script) => script.id === scriptId);
      if (script) {
        const index = script.instances.findIndex(
          (inst) => inst.createdById === instance.createdById,
        );
        if (index !== -1) {
          script.instances[index] = instance;
        }
      }
    },
    removeInstanceFromScript: (
      state,
      action: PayloadAction<{ scriptId: string; instanceId: string }>,
    ) => {
      const { scriptId, instanceId } = action.payload;
      const script = state.content.find((script) => script.id === scriptId);
      if (script) {
        script.instances = script.instances.filter(
          (inst) => inst.createdById !== instanceId,
        );
      }
    },
  },
});

export const {
  scriptsGet,
  scriptStart,
  scriptPause,
  scriptStop,
  addInstanceToScript,
  updateInstanceInScript,
  removeInstanceFromScript,
} = scriptsSlice.actions;
export default scriptsSlice.reducer;
