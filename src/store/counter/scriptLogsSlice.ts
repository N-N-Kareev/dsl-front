import {
  PayloadAction,
  createSlice,
  createAsyncThunk,
  AnyAction
} from '@reduxjs/toolkit';
import { initialState } from '../initialState';
import { Item } from '@/src/components/AllModals/FilterModal/style';
import { ScriptInterface } from './scriptsSlice';

import axios from 'axios';

export const scriptLogsSlice = createSlice({
  name: 'scriptLogs',
  initialState: initialState.scriptLogs,
  reducers: {
    scriptGetLogsReducer: (state, action: PayloadAction<ScriptInterface>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    scriptPostStop: (state) => {
      state.containerStatus = 'COMPLETE';
    }
  },
  extraReducers: builder
});

export const { scriptGetLogsReducer, scriptPostStop } = scriptLogsSlice.actions;
