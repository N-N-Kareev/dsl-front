import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { ScriptDraft, scriptDraftCreate } from '../counter/scriptDraft';
import { createScriptDraftByIdRequest } from '@/src/requests/createScriptDraftByIdRequest';

export const createScriptDraftById =
  (
    departmentId: string,
    sourceId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createScriptDraftByIdRequest(departmentId, sourceId);
      if (data !== null) {
        dispatch(scriptDraftCreate(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
