import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { ComponentType } from "@/src/components/ScriptWizard/config/componentTypes";

export interface InputOrOutput {
  draftId: string;
  sourceId: string;
  index: number;
  type: "INPUT" | "OUTPUT";
  color: string;
  label: string;
  icon?: string;
}

export interface TabElement {
  draftId: string;
  sourceId: string;
  type: ComponentType;
  metadata: Record<string, any>;
  value: {};
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Tab {
  draftId: string;
  sourceId: string;
  index: number;
  name: string;
  elements: TabElement[];
}

export interface BlockSection {
  draftId: string;
  sourceId: string;
  type: "BLOCK";
  index: number;
  name: string;
  columns: number;
  rows: number;
  tabs: Tab[];
}

interface Content {
  title: string;
  subTitle: string;
  text: string;
  script: boolean;
  configuration: boolean;
  icon?: string;
}

export interface ScriptBlockDraft {
  draftId: string;
  sourceId: string;
  type: "TWIN" | "INPUT" | "RHOMBUS" | "TEXT" | "SCRIPT_GENERATOR";
  content: Content | null;
  fileVersion?: string;
  io: InputOrOutput[];
  blockSections: BlockSection[];
  configurationSections: BlockSection[];
  icon?: string;
}

export const scriptBlockDraftSlice = createSlice({
  name: "scriptBlockDraft",
  initialState: initialState.scriptBlockDraft,
  reducers: {
    createScriptBlockDraft: (
      state,
      action: PayloadAction<ScriptBlockDraft>,
    ) => {
      const { payload } = action;
      return (state = payload);
    },
    createInputBlockDraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    createIODraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    putConfElement: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    updateIODraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    deleteIODraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    creareSectionDraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    updateSectionDraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    updateBlockContentDraft: (
      state,
      action: PayloadAction<ScriptBlockDraft>,
    ) => {
      const { payload } = action;
      return (state = payload);
    },
    updateElementTabDraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    deleteSectionDraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    deleteScriptBlockDraft: (state, action: PayloadAction) => {
      return (state = null);
    },
    createTabDraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    updateTabDraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    deleteTabDraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      return (state = payload);
    },
    getScriptBlockDraft: (state, action: PayloadAction<ScriptBlockDraft>) => {
      const { payload } = action;
      console.log(
        "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!SCRIPT BLOCK DRAFT REDUCER",
        payload,
      );
      return (state = payload);
    },
    updateTabNameLocal: (
      state,
      action: PayloadAction<{ tabId: string; newName: string }>,
    ) => {
      const { tabId, newName } = action.payload;

      state?.configurationSections.forEach((section) => {
        const tab = section.tabs.find((t) => t.draftId === tabId);
        if (tab) tab.name = newName;
      });
    },
    updateSectionNameLocal: (
      state,
      action: PayloadAction<{ sectionId: string; newName: string }>,
    ) => {
      const { sectionId, newName } = action.payload;

      const section = state?.configurationSections.find(
        (s) => s.draftId === sectionId,
      );

      if (section) {
        section.name = newName;
      }
    },
  },
});

export const {
  createScriptBlockDraft,
  createInputBlockDraft,
  createIODraft,
  updateIODraft,
  deleteIODraft,
  creareSectionDraft,
  updateSectionDraft,
  deleteSectionDraft,
  createTabDraft,
  updateTabDraft,
  deleteTabDraft,
  putConfElement,
  updateBlockContentDraft,
  updateElementTabDraft,
  getScriptBlockDraft,
  deleteScriptBlockDraft,
  updateTabNameLocal,
  updateSectionNameLocal,
} = scriptBlockDraftSlice.actions;
