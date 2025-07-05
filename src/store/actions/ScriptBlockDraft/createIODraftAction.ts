import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  createIODraft,
  ScriptBlockDraft,
} from "../../counter/scriptBlockDraftSlice";
import { createInputOrOutputDraftRequest } from "@/src/requests/ScriptBlockDraft/createInputOrOutputDraftRequest";

export const createIODraftAction =
  (
    scriptBlockDraftId: string,
    index: number,
    color: string,
    label: string,
    type: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createInputOrOutputDraftRequest(
        scriptBlockDraftId,
        index,
        color,
        label,
        type,
      );
      if (data !== null) {
        dispatch(createIODraft(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
