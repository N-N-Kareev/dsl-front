import { AnyAction, PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  ScriptBlockDraft,
  updateTabDraft,
  updateTabNameLocal,
} from "../../counter/scriptBlockDraftSlice";
import { updateTabDraftRequest } from "@/src/requests/ScriptBlockDraft/updateTabDraftRequest";

export const updateTabDraftAction =
  (
    scriptBlockDraftId: string,
    tabId: string,
    newName: string,
    oldName: string,
    index: number,
  ): ThunkAction<void, RooteState, unknown, AnyAction> =>
  async (dispatch) => {
    dispatch(updateTabNameLocal({ tabId, newName }));

    try {
      const data = await updateTabDraftRequest(
        scriptBlockDraftId,
        tabId,
        newName,
        index,
      );

      if (data) {
        dispatch(updateTabDraft(data));
      }
    } catch (e) {
      dispatch(updateTabNameLocal({ tabId, newName: oldName }));
      console.error(e);
    }
  };
