import { ThunkAction } from "@reduxjs/toolkit";
import { RooteState, store } from "@/src/store/store";
import { PayloadAction } from "@reduxjs/toolkit";
import { setScriptInstanceDraft } from "@/src/store/counter/scriptInstanceDraftSlice"; // твой slice
import { getScriptInstanceDraftRequest } from "@/src/requests/Script/getScriptInstanceDraftRequest";
import { openSnackBarAction } from "../openSnackBar";
import { SnackType } from "../../counter/snackBarSlice";

export const getScriptInstanceDraftAction =
  (
    scriptId: string,
    instanceDraftId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<any>> =>
  async (dispatch) => {
    try {
      const data = await getScriptInstanceDraftRequest(
        scriptId,
        instanceDraftId,
      );
      if (data) {
        dispatch(setScriptInstanceDraft(data));
      }
    } catch (e: any) {
      store.dispatch(openSnackBarAction(SnackType.error, e.message, true));
    }
  };
