import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { getScriptFiles } from '@/src/requests/getScriptFiles';
import { ScriptList, scriptListGet } from '../counter/scriptListSlice';
import { getCurrentVerion } from '@/src/requests/getCurrentVersion';

export const getScriptListCurrentVersion =
  (
    id: string,
    version?: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptList[]>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getCurrentVerion(id, version);
      if (data !== null) {
        dispatch(scriptListGet(data.content));
      }
    } catch (e) {
      return console.log(e);
    }
  };
//
