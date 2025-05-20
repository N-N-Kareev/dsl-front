import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  deleteTabDraft,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { deleteTabDraftRequest } from "@/src/requests/ScriptBlockDraft/deleteTabDraftRequest";

export const deleteTabDraftAction =
  (
    scriptBlockDraftId: string,
    tabId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteTabDraftRequest(scriptBlockDraftId, tabId);
      if (data !== null) {
        dispatch(deleteTabDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
