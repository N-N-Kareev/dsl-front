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
        console.log(id,
            version)
      const data = await getCurrentVerion(id, version);
      console.log(data);
      if (data !== null) {
        console.log(123);
        dispatch(scriptListGet(data.content));
      }
    } catch (e) {
      return console.log(e);
    }
  };
//
