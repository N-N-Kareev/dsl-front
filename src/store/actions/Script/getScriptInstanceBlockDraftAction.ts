import { ThunkAction } from "@reduxjs/toolkit";
import { RooteState, store } from "@/src/store/store";
import { PayloadAction } from "@reduxjs/toolkit";
import { getScriptInstanceBlockDraftRequest } from "@/src/requests/Script/getScriptInstanceBlockDraftRequest";
import { setScriptInstanceBlockDraft } from "@/src/store/counter/scriptInstanceBlockDraftSlice";
import { openSnackBarAction } from "../openSnackBar";
import { SnackType } from "../../counter/snackBarSlice";

export const getScriptInstanceBlockDraftAction =
  (
    scriptId: string,
    instanceDraftId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<any>> =>
  async (dispatch) => {
    try {
      const data = await getScriptInstanceBlockDraftRequest(
        scriptId,
        instanceDraftId,
      );

      if (data) {
        console.log("2) Get ScriptInstanceBlockDraft:", data);
        dispatch(setScriptInstanceBlockDraft(data));
      } else {
        store.dispatch(
          openSnackBarAction(SnackType.error, "Ошибка загрузки", true),
        );
      }
    } catch (e: any) {
      store.dispatch(openSnackBarAction(SnackType.error, e.message, true));
    }
  };
