import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  ScriptBlockDraft,
  updateSectionDraft,
} from "../../counter/scriptBlockDraftSlice";
import { updateSectionDraftRequest } from "@/src/requests/ScriptBlockDraft/updateSectionDraftRequest";

export const updateSectionDraftAction =
  (
    scriptBlockDraftId: string,
    sectionId: string,
    index: number,
    name: string,
    columns: number,
    rows: number,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateSectionDraftRequest(
        scriptBlockDraftId,
        sectionId,
        index,
        name,
        columns,
        rows,
      );
      if (data !== null) {
        dispatch(updateSectionDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
