import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { deleteScriptBlockDraft } from "../../counter/scriptBlockDraftSlice";
import { deleteScriptBlockDraftRequest } from "@/src/requests/ScriptBlockDraft/deleteScriptBlockDraftRequest";

export const deleteScriptBlockDraftAction =
  (
    scriptBlockDraftId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      await deleteScriptBlockDraftRequest(scriptBlockDraftId);
      dispatch(deleteScriptBlockDraft());
    } catch (e) {
      return console.log(e);
    }
  };
