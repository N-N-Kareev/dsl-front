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
    x: number,
    y: number,
    text?: string,
    name?: string,
    width?: number,
    height?: number,
    metadata?: Record<string, any>,
    value?: Record<string, any>,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateElementTabDraftRequest(
        scriptBlockDraftId,
        elementId,
        x,
        y,
        text,
        name,
        width,
        height,
        metadata,
        value,
      );
      if (data !== null) {
        dispatch(updateElementTabDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
