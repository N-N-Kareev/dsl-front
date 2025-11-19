import { ThunkAction } from "@reduxjs/toolkit";
import { RooteState, store } from "@/src/store/store";
import { PayloadAction } from "@reduxjs/toolkit";
import { getScriptInstanceBlockRequest } from "@/src/requests/Script/getScriptInstanceBlockRequest";
import { setScriptInstanceBlock } from "@/src/store/counter/scriptInstanceBlockSlice";
import { openSnackBarAction } from "../openSnackBar";
import { SnackType } from "../../counter/snackBarSlice";

export const getScriptInstanceBlockAction =
  (
    scriptId: string,
    instanceDraftId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<any>> =>
  async (dispatch) => {
    try {
      const data = await getScriptInstanceBlockRequest(
        scriptId,
        instanceDraftId,
      );

      if (data) {
        dispatch(setScriptInstanceBlock(data));
      }
    } catch (e: any) {
      store.dispatch(openSnackBarAction(SnackType.error, e.message, true));
    }
  };
