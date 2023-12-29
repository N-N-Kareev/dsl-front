import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { postScriptPauseRequest } from '@/src/requests/postScriptPauseRequest';
import { ScriptAction, scriptOnePause } from '../counter/scriptOneSlice';

export const pauseScriptOne =
  (
    scriptId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptAction>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await postScriptPauseRequest(scriptId);
      if (data) {
        dispatch(scriptOnePause(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
