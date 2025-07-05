import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  creareSectionDraft,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { createSectionDraftRequest } from "@/src/requests/ScriptBlockDraft/createSectionDraftRequest";

export const createSectionDraftAction =
  (
    scriptBlockDraftId: string,
    type: string,
    index: number,
    name: string,
    columns: number,
    rows: number,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createSectionDraftRequest(
        scriptBlockDraftId,
        type,
        index,
        name,
        columns,
        rows,
      );
      if (data !== null) {
        dispatch(creareSectionDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
