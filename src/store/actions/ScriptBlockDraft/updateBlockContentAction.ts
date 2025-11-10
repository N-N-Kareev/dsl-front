import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  updateBlockContentDraft,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { updateBlockContentRequest } from "@/src/requests/ScriptBlockDraft/updateBlockContentRequest";

export const updateBlockContentAction =
  (
    scriptBlockDraftId: string,
    title: string,
    subTitle: string,
    text: string,
    type: string,
    showConfig: boolean,
    showScript: boolean,
    icon?: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateBlockContentRequest(
        scriptBlockDraftId,
        title,
        subTitle,
        text,
        type,
        showConfig,
        showScript,
        icon,
      );
      if (data !== null) {
        dispatch(updateBlockContentDraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
