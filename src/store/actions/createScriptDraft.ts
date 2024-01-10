import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { ScriptDraft, scriptDraftCreate } from '../counter/scriptDraft';
import { createScriptDraftRequest } from '@/src/requests/createScriptDraftRequest';

export const createScriptDraft =
  (
    departmentId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createScriptDraftRequest(departmentId);
      console.log(data);

      if (data !== null) {
        dispatch(scriptDraftCreate(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
