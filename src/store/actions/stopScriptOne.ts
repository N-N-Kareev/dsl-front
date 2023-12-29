import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { postScriptStopRequest } from '@/src/requests/postScriptStopRequest';
import { ScriptAction, scriptOneStop } from '../counter/scriptOneSlice';

export const stopScriptOne =
  (
    scriptId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptAction>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await postScriptStopRequest(scriptId);
      if (data) {
        dispatch(scriptOneStop(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
