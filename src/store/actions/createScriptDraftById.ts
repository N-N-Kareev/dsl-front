import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { ScriptDraft, scriptDraftCreate } from "../counter/scriptDraft";
import { createScriptDraftByIdRequest } from "@/src/requests/createScriptDraftByIdRequest";
import { createCurrentScriptDraftRequest } from "@/src/requests/createCurrentScriptDraft";

export const createScriptDraftById =
  (
    sourceId: string,
    groupId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createCurrentScriptDraftRequest(sourceId, groupId);
      if (data !== null) {
        dispatch(scriptDraftCreate(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
