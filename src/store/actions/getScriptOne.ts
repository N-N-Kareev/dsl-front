import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { ScriptOne, scriptOneGet } from '../counter/scriptOneSlice';
import { getScriptById } from '@/src/requests/getScriptById';

export const getScriptOne =
  (
    scriptId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptOne>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getScriptById(scriptId);
      console.log(data)
      if (data !== null) {
        dispatch(scriptOneGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
