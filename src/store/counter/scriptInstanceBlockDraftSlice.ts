import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { ComponentType } from "@/src/components/ScriptWizard/config/componentTypes";

export interface ScriptInstanceElement {
  id: string;
  type: ComponentType;
  metadata: any;
  value: any;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fileVersion: string;
  scriptInstanceConfSourceId: string;
  scriptInstanceConfDraftId: string;
  scriptInstanceConfId: string;
  scriptInstanceFileVersionId: string;
}

export interface ScriptInstanceTab {
  id: string;
  index: number;
  name: string;
  elements: ScriptInstanceElement[];
}

export interface ScriptInstanceSection {
  id: string;
  type: "BLOCK" | "CONFIGURATION";
  index: number;
  name: string;
  columns: number;
  rows: number;
  tabs: ScriptInstanceTab[];
}

export interface ScriptInstanceIO {
  id: string;
  index: number;
  type: "INPUT" | "OUTPUT";
  color: string;
  label: string;
  fileVersion: string;
  icon: string;
}

export interface ScriptInstanceBlockDraft {
  id: string;
  type: string;
  content: any;
  confPosition: "SIDE_BAR" | "CENTER" | string;
  fileVersion: string;
  io: ScriptInstanceIO[];
  blockSections: ScriptInstanceSection[];
  configurationSections: ScriptInstanceSection[];
}

export const scriptInstanceBlockDraftSlice = createSlice({
  name: "scriptInstanceBlockDraft",
  initialState:
    initialState.scriptInstanceBlockDraft as ScriptInstanceBlockDraft,

  reducers: {
    setScriptInstanceBlockDraft: (
      state,
      action: PayloadAction<ScriptInstanceBlockDraft>,
    ) => {
      console.log("3) set ScriptInstanceBlockDraft", action.payload);
      return action.payload;
    },

    clearScriptInstanceBlockDraft: (state) => {
      return {} as ScriptInstanceBlockDraft;
    },
  },
});

export const { setScriptInstanceBlockDraft, clearScriptInstanceBlockDraft } =
  scriptInstanceBlockDraftSlice.actions;

export default scriptInstanceBlockDraftSlice.reducer;
