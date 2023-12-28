import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';
import { Item } from '@/src/components/AllModals/FilterModal/style';
import { ScriptInterface } from './scriptsSlice';

export const scriptLogsSlice = createSlice({
  name: 'scriptLogs',
  initialState: initialState.scriptLogs,
  reducers: {
    scriptGetLogsReducer: (state, action: PayloadAction<ScriptInterface>) => {
      const { payload } = action;
      return (state = { ...payload });
    }
  }
});

export const { scriptGetLogsReducer } = scriptLogsSlice.actions;
