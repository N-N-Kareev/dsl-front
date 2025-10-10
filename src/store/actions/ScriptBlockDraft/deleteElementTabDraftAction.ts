import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  ScriptBlockDraft,
  updateElementTabDraft,
} from "../../counter/scriptBlockDraftSlice";
import { deleteElementTabDraftRequest } from "@/src/requests/ScriptBlockDraft/deleteElementTabDraftRequest";

export const deleteElementTabDraftAction =
  (
    scriptBlockDraftId: string,
    elementId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteElementTabDraftRequest(
        scriptBlockDraftId,
        elementId,
      );
      if (data !== null) {
        dispatch(updateElementTabDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
