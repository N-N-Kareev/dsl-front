import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  createScriptBlockDraft,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { createBlockDraftRequest } from "@/src/requests/ScriptBlockDraft/createBlockDraftRequest";

export const createBlockDraftAction =
  (
    scriptDraftId: string,
    type?: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createBlockDraftRequest(scriptDraftId, type);
      if (data !== null) {
        dispatch(createScriptBlockDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
