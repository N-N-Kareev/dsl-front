import { createSlice, PayloadAction } from '@reduxjs/toolkit';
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
    scriptListGet: (_, { payload }: PayloadAction<ScriptList[]>) => {
      return payload;
    },
    addScript: (state, action: PayloadAction<ScriptList[] | ScriptList>) => {
      const { payload } = action;
      console.log('addScript', action);
      if (Array.isArray(payload)) {
        state = [...state, ...payload];
        return state;
      }
      return [...state, payload];
    },
    updateScript: (state, action: PayloadAction<ScriptList>) => {
      const { payload } = action;

      return [...state.filter((script) => script.id !== payload.id), payload];
    },
    setList(_, { payload }: PayloadAction<ScriptList[]>) {
      return payload;
    },
    removeScripts(state, { payload }: PayloadAction<string[]>) {
      return state.filter((script) => !payload.find((id) => id === script.id));
    }
  }
});

export const {
  scriptListGet,
  addScript,
  updateScript,
  setList,
  removeScripts
} = scriptListSlice.actions;
