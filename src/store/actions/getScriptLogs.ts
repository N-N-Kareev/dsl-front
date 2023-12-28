import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { getScriptLogsRequest } from '@/src/requests/getScriptLogsRequest';
import { ScriptLog, scriptGetLogsReducer } from '../counter/scriptLogsSlice';

export const getScriptLogs =
  (
    scriptId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptLog>> =>
  async (dispath): Promise<void | unknown> => {
    try {
      const data = await getScriptLogsRequest(scriptId);
      console.log('data:', data);
      if (data !== null) {
        dispath(scriptGetLogsReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
