import { createAsyncThunk } from '@reduxjs/toolkit';
import { ScriptInterface } from '../../counter/scriptsSlice';
import { ScriptLogsInitial } from '../../initialState';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const scriptLogsInitialState: ScriptLogsInitial = {
  scriptObject: {} as ScriptInterface,

  loading: false,
  error: null
};

type GetScriptLogsPayload = {
  scriptId: string;
};

export const getScriptLogsThunk = createAsyncThunk<
  ScriptInterface,
  GetScriptLogsPayload,
  { rejectValue: string }
>('scriptLogs/getScriptLogs', async ({ scriptId }, { rejectWithValue }) => {
  const accessToken = sessionStorage.getItem('accessToken');

  try {
    const response = await axios.get(`${API_URL}/scripts/${scriptId}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    // console.log(response);
    if (!(response.status >= 200 && response.status <= 299)) {
      throw new Error();
    }

    return response.data;
  } catch (error) {
    console.log(error);
    return rejectWithValue('Server error!');
  }
});
