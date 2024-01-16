import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { getScriptFiles } from '@/src/requests/getScriptFiles';
import { ScriptList, scriptListGet } from '../counter/scriptListSlice';

export const getScriptList =
  (
    sourceId: string,
    draftId?: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptList[]>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      console.log('getScriptList')
      const data = await getScriptFiles(sourceId, draftId);
      if (data !== null) {
        dispatch(scriptListGet(data.content));
      }
    } catch (e) {
      return console.log(e);
    }
  };
//
