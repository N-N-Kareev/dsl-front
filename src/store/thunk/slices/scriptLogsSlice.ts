import {
  PayloadAction,
  createSlice,
  createAsyncThunk,
  AnyAction
} from '@reduxjs/toolkit';
import { ScriptInterface } from '../../counter/scriptsSlice';

import axios from 'axios';
import { ScriptLogsInitial } from '../../initialState';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type GetScriptLogsPayload = {
  scriptId: string;
  accessToken: string;
};

const scriptLogsInitialState: ScriptLogsInitial = {
  scriptObject: {} as ScriptInterface,

  loading: false,
  error: null
};

export const getScriptLogs = createAsyncThunk<
  ScriptInterface,
  GetScriptLogsPayload,
  { rejectValue: string }
>(
  'scriptLogs/getScriptLogs',
  async ({ scriptId, accessToken }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/scripts/${scriptId}`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });

      console.log(response);
      if (!(response.status >= 200 && response.status <= 299)) {
        throw new Error();
      }

      return response.data;
    } catch (error) {
      console.log(error);
      return rejectWithValue('Server error!');
    }
  }
);

export const scriptLogsSlice = createSlice({
  name: 'scriptLogs',
  initialState: scriptLogsInitialState,
  reducers: {
    // scriptGetLogsReducer: (state, action: PayloadAction<ScriptInterface>) => {
    //   const { payload } = action;
    //   return (state. = { ...payload });
    // },
    // scriptPostStop: (state) => {
    //   state.containerStatus = 'COMPLETE';
    // }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getScriptLogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getScriptLogs.fulfilled, (state, action) => {
        state.scriptObject = action.payload;
        state.loading = false;
      })
      .addCase(getScriptLogs.rejected, (state, action) => {
        console.log(action.payload);
        // state.error = action.payload;
        // state.loading = false;
      });
  }
});

export const {} = scriptLogsSlice.actions;

export default scriptLogsSlice.reducer;
//scriptGetLogsReducer, scriptPostStop
