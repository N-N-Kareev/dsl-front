import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { getScriptFiles } from '@/src/requests/getScriptFiles';
import { ScriptList, addScript, scriptListGet } from '../counter/scriptListSlice';
import { addScriptFile } from '@/src/requests/addScriptFile';

export const createScriptFile =
  (
    file: File,
    id: string,
    filePath: string,
    currentDraft?: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptList[] | ScriptList>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await addScriptFile(file, id, filePath, currentDraft);
      console.log(data);
      if (data !== null) {
        dispatch(addScript(data.content));
      }
    } catch (e) {
      return console.log(e);
    }
  };
//
