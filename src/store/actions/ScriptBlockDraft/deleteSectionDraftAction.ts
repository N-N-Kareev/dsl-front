import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  deleteSectionDraft,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { deleteSectionDraftRequest } from "@/src/requests/ScriptBlockDraft/deleteSectionDraftRequest";

export const deleteSectionDraftAction =
  (
    scriptBlockDraftId: string,
    sectionId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteSectionDraftRequest(
        scriptBlockDraftId,
        sectionId,
      );
      if (data !== null) {
        dispatch(deleteSectionDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
