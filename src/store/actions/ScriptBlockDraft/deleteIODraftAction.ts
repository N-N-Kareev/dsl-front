import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  deleteIODraft,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { deleteInputOrOutputDraftRequest } from "@/src/requests/ScriptBlockDraft/deleteInputOrOutputDraftRequest";

export const deleteIODraftAction =
  (
    scriptBlockDraftId: string,
    inputOrOutpuId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteInputOrOutputDraftRequest(
        scriptBlockDraftId,
        inputOrOutpuId,
      );
      if (data !== null) {
        dispatch(deleteIODraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
