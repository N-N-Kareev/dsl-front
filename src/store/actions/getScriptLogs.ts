import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { getScriptLogsRequest } from '@/src/requests/getScriptLogsRequest';
// import { scriptGetLogsReducer } from '../axiosImplemented/slices/scriptLogsSlice';
import { ScriptInterface } from '../counter/scriptsSlice';

export const getScriptLogs =
  (
    scriptId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptInterface>> =>
  async (dispath): Promise<void | unknown> => {
    try {
      const data = await getScriptLogsRequest(scriptId);
      if (data !== null) {
        // dispath(scriptGetLogsReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
