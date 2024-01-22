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
    scriptListGet: (state, action: PayloadAction<ScriptList[]>) => {
      const { payload } = action;
      console.log({payload})
      return (state = [ ...payload]);
    },
    addScript: (state, action: PayloadAction<ScriptList[] | ScriptList>) => {
      const { payload } = action;
      console.log('add')
      if (Array.isArray(payload)) {
        state = [...state, ...payload]
        return state;
      }
      console.log([...state, payload])
        return (state = [...state, payload]);
  
    }
    
  }
});

export const { scriptListGet,addScript } = scriptListSlice.actions;
