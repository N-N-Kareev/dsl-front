import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';
export interface ScriptList {
    contentLength: number;
    contentType: string;
    id: string;
    name: string;
    path: string;
    isFolder?: boolean;
  }
  


export const scriptListSlice = createSlice({
  name: 'scriptList',
  initialState: initialState.scriptList,
  reducers: {
    scriptListGet: (state, action: PayloadAction<ScriptList>) => {
      const { payload } = action;
      return (state = [...state, payload]);
    },
    
  }
});

export const { scriptListGet } = scriptListSlice.actions;
