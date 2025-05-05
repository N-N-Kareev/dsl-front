import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  ScriptBlockDraft,
  updateElementTabDraft,
} from "../../counter/scriptBlockDraftSlice";
import { updateElementTabDraftRequest } from "@/src/requests/ScriptBlockDraft/updateElementTabDraftRequest";

export const updateElementTabDraftAction =
  (
    scriptBlockDraftId: string,
    elementId: string,
    text: string,
    name: string,
    x: number,
    y: number,
    width: number,
    height: number,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateElementTabDraftRequest(
        scriptBlockDraftId,
        elementId,
        text,
        name,
        x,
        y,
        width,
        height,
      );
      if (data !== null) {
        dispatch(updateElementTabDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
