import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  ScriptBlockDraft,
  updateIODraft,
} from "../../counter/scriptBlockDraftSlice";
import { updateInputOrOutputDraftRequest } from "@/src/requests/ScriptBlockDraft/updateInputOrOutputDraftRequest";

export const updateIODraftAction =
  (
    scriptBlockDraftId: string,
    inputOrOutpuId: string,
    index: number,
    color: string,
    label: string,
    icon?: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateInputOrOutputDraftRequest(
        scriptBlockDraftId,
        inputOrOutpuId,
        index,
        color,
        label,
        icon,
      );
      if (data !== null) {
        dispatch(updateIODraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
