import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  createTabDraft,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { createTabDraftRequest } from "@/src/requests/ScriptBlockDraft/createTabDraftRequest";

export const createTabDraftAction =
  (
    scriptBlockDraftId: string,
    sectionId: string,
    name: string,
    index: number,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createTabDraftRequest(
        scriptBlockDraftId,
        sectionId,
        name,
        index,
      );
      if (data !== null) {
        dispatch(createTabDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
