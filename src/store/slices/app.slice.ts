import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import React from "react";
import { IStorage } from "@/src/models/IStorage";

type SectionType = "components" | "css" | "filter";

export interface SettingsState {
  section: "components" | "css" | "filter";
  name: string;
  data: string;
  selector: string;
  widgetTemplateId: string;
}

export type ToolbarState = {
  order: "grid" | "list";
  settings: SettingsState | null;
  extended: boolean;
  widget: IStorage | null;
};

export interface AppState {
  isSidebarFullOpened: boolean;
  modalContent: React.ReactNode | null;
  toolbar: ToolbarState;
  css: object;
  isFullscreenMode: boolean;
}

const initialState: AppState = {
  isSidebarFullOpened: false,
  modalContent: null,
  css: {},
  toolbar: {
    order: "grid",
    settings: null,
    extended: false,
    widget: null,
  },
  isFullscreenMode: false,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    openSidebar(state) {
      state.isSidebarFullOpened = true;
    },
    closeSidebar(state) {
      state.isSidebarFullOpened = false;
    },
    setModalContent(state, action: PayloadAction<React.ReactNode>) {
      state.modalContent = action.payload;
    },
    clearModalContent(state) {
      state.modalContent = null;
    },
    setToolbarOrder(
      state,
      action: PayloadAction<{ type: "grid" | "list"; widget?: IStorage }>,
    ) {
      state.toolbar.order = action.payload.type;

      if (action.payload?.widget) {
        state.toolbar.widget = action.payload.widget;
      }
    },
    openToolbarSettings(state, action: PayloadAction<string>) {
      state.toolbar.settings = {
        name: "",
        section: "components",
        data: "",
        selector: "",
        widgetTemplateId: action.payload,
      };
    },
    setToolbarSettingsSection(state, action: PayloadAction<SectionType>) {
      if (!state.toolbar.settings) return;
      state.toolbar.settings.section = action.payload;
    },
    closeToolbarSettings(state) {
      state.toolbar.settings = null;
    },
    setFullscreenMode(state, action: PayloadAction<boolean>) {
      state.isFullscreenMode = action.payload;
    },
    setToolbarExtended(state, action: PayloadAction<boolean>) {
      state.toolbar.extended = action.payload;
    },
    setCSS(state, action: PayloadAction<{ key: string; value: string }>) {
      state.css = {
        ...state.css,
        [action.payload.key]: action.payload.value,
      };
    },
  },
});

export const appActions = appSlice.actions;
