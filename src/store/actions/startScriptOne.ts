import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { postScriptStartRequest } from "@/src/requests/postScriptStartRequest";
import { ScriptAction, scriptOneStart } from "../counter/scriptOneSlice";

export const startScriptOne =
  (
    scriptId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptAction>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await postScriptStartRequest(scriptId);
      if (data) {
        console.log("START SCRIPT_ONEEEEE:", data);
        dispatch(scriptOneStart(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
