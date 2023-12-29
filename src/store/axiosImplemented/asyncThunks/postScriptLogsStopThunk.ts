import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface PostScriptLogsStopPayload {
  scriptId: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const postScriptLogsStopThunk = createAsyncThunk<
  string,
  PostScriptLogsStopPayload,
  { rejectValue: string }
>('scriptLogs/postScriptStop', async ({ scriptId }, { rejectWithValue }) => {
  const accessToken = sessionStorage.getItem('accessToken');

  try {
    // console.log('accessToken', accessToken);
    // console.log(scriptId);
    const response = await axios.post(`${API_URL}/scripts/${scriptId}/stop`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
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
});
