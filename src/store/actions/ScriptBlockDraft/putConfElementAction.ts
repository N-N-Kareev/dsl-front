import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  putConfElement,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { putConfElementRequest } from "@/src/requests/ScriptBlockDraft/putConfElementRequest";

export const putConfElementAction =
  (
    scriptBlockDraftId: string,
    tabId: string,
    type: string,
    // text: string,
    name: string,
    x: number,
    y: number,
    width: number,
    height: number,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await putConfElementRequest(
        scriptBlockDraftId,
        tabId,
        type,
        // text,
        name,
        x,
        y,
        width,
        height,
      );
      if (data !== null) {
        dispatch(putConfElement(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
