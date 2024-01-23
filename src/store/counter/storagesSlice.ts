import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Storage {
  id: string;
  type: string;
  name: string;
  databaseId: string;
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
}

export interface StoragesData {
  totalElements: number;
  content: Storage[];
}

export const storagesSlice = createSlice({
  name: 'storages',
  initialState: initialState.storages,
  reducers: {
    storagesGet: (state, action: PayloadAction<StoragesData>) => {
      const { payload } = action;
      return (state = { ...payload });
    }
  }
});

export const { storagesGet } = storagesSlice.actions;
