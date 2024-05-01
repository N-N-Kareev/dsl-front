import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import React from 'react';

type SectionType = 'components' | 'css' | 'filter';

export interface SettingsState {
  section: 'components' | 'css' | 'filter';
  name: string;
  data: string;
  selector: string;
}

export type ToolbarState = {
  order: 'grid' | 'list';
  settings: SettingsState | null;
  extended: boolean;
};

export interface AppState {
  isSidebarFullOpened: boolean;
  modalContent: React.ReactNode | null;
  toolbar: ToolbarState;
  isFullscreenMode: boolean;
}

const initialState: AppState = {
  isSidebarFullOpened: false,
  modalContent: null,
  toolbar: {
    order: 'grid',
    settings: null,
    extended: false,
  },
  isFullscreenMode: false,
};

export const appSlice = createSlice({
  name: 'app',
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
    setToolbarOrder(state, action: PayloadAction<'grid' | 'list'>) {
      state.toolbar.order = action.payload;
    },
    openToolbarSettings(state) {
      state.toolbar.settings = {
        name: '',
        section: 'components',
        data: '',
        selector: '',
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
  },
});

export const appActions = appSlice.actions;
