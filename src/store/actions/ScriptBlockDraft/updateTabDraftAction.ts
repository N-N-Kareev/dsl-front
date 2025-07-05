import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  ScriptBlockDraft,
  updateTabDraft,
} from "../../counter/scriptBlockDraftSlice";
import { updateTabDraftRequest } from "@/src/requests/ScriptBlockDraft/updateTabDraftRequest";

export const updateTabDraftAction =
  (
    scriptBlockDraftId: string,
    tabId: string,
    name: string,
    index: number,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      console.log(
        "updateTabDraftAction",
        scriptBlockDraftId,
        tabId,
        name,
        index,
      );

      const data = await updateTabDraftRequest(
        scriptBlockDraftId,
        tabId,
        name,
        index,
      );
      if (data !== null) {
        dispatch(updateTabDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
