import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';
import { Item } from '@/src/components/AllModals/FilterModal/style';

export interface Script {
  id: string;
  name: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  lastModifiedByName: string;
  createdByName: string;
}

export interface ScriptsData {
  totalElements: number;
  content: Script[];
}

export const scriptsSlice = createSlice({
  name: 'scripts',
  initialState: initialState.scripts,
  reducers: {
    scriptsGet: (state, action: PayloadAction<ScriptsData>) => {
      const { payload } = action;
      return (state = { ...payload });
    }
  }
});

export const { scriptsGet } = scriptsSlice.actions;
