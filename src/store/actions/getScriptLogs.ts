import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { getScriptLogsRequest } from '@/src/requests/getScriptLogsRequest';
import { LogsData, scriptLogsGet } from '../counter/scriptLogsSlice';

export const getScriptLogs =
  (
    scriptId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<LogsData>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getScriptLogsRequest(scriptId);
      if (data !== null) {
        dispatch(scriptLogsGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
