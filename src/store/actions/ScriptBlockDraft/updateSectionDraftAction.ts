import { AnyAction, PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  ScriptBlockDraft,
  updateSectionDraft,
  updateSectionNameLocal,
} from "../../counter/scriptBlockDraftSlice";
import { updateSectionDraftRequest } from "@/src/requests/ScriptBlockDraft/updateSectionDraftRequest";

export const updateSectionDraftAction =
  (
    scriptBlockDraftId: string,
    sectionId: string,
    index: number,
    newName: string,
    columns: number,
    rows: number,
    oldName: string,
  ): ThunkAction<void, RooteState, unknown, AnyAction> =>
  async (dispatch) => {
    dispatch(updateSectionNameLocal({ sectionId, newName }));
    try {
      const data = await updateSectionDraftRequest(
        scriptBlockDraftId,
        sectionId,
        index,
        newName,
        columns,
        rows,
      );
      if (data !== null) {
        dispatch(updateSectionDraft(data));
      }
    } catch (e) {
      dispatch(
        updateSectionNameLocal({ sectionId, newName: oldName || "No name" }),
      );
      console.error(e);
    }
  };
