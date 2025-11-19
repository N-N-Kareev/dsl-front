import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { BlockSection, InputOrOutput } from "./scriptBlockDraftSlice";
import { ComponentType } from "@/src/components/ScriptWizard/config/componentTypes";

export interface ScriptInstanceBlockIO {
  id: string;
  index: number;
  type: "INPUT" | "OUTPUT";
  color: string;
  label: string;
  icon?: string;
}

export interface TabElement {
  id: string;
  type: ComponentType;
  metadata: Record<string, any>;
  value: {};
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Tab {
  id: string;
  index: number;
  name?: string;
  elements: TabElement[];
}

export interface ScriptInstanseConfigurationSection {
  id: string;
  type: "BLOCK";
  index: number;
  name: string;
  columns: number;
  rows: number;
  tabs: Tab[];
}
export interface ScriptInstanceBlock {
  id: string;
  type: "TWIN" | "INPUT" | "RHOMBUS" | "TEXT" | "SCRIPT_GENERATOR";
  confPosition: string;
  io: ScriptInstanceBlockIO[];
  blockSections: any[];
  configurationSections: ScriptInstanseConfigurationSection[];
}

export const scriptInstanceBlockSlice = createSlice({
  name: "scriptInstanceBlock",
  initialState: initialState.scriptInstanceBlock as ScriptInstanceBlock,
  reducers: {
    setScriptInstanceBlock: (
      state,
      action: PayloadAction<ScriptInstanceBlock>,
    ) => {
      return action.payload;
    },
    clearScriptInstanceBlock: () => {
      return {} as ScriptInstanceBlock;
    },
  },
});

export const { setScriptInstanceBlock, clearScriptInstanceBlock } =
  scriptInstanceBlockSlice.actions;

export default scriptInstanceBlockSlice.reducer;
