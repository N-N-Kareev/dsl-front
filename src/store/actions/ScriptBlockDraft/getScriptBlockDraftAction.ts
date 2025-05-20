import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  getScriptBlockDraft,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { getScriptBlockDraftRequest } from "@/src/requests/ScriptBlockDraft/getScriptBlockDraftRequest";

export const getScriptBlockDraftAction =
  (
    scriptBlockDraftId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getScriptBlockDraftRequest(scriptBlockDraftId);
      if (data !== null) {
        dispatch(getScriptBlockDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
