import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { postScriptStartRequest } from "@/src/requests/postScriptStartRequest";
import { ScriptAction, scriptOneStart } from "../counter/scriptOneSlice";
import { postScriptWithInstanceStartRequest } from "@/src/requests/postScriptWithInstanceStartRequest";

export const startScriptOne =
  (
    scriptId: string,
    instanceId?: string | null,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptAction>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      if (instanceId) {
        const data = await postScriptWithInstanceStartRequest(
          scriptId,
          instanceId,
        );
      } else {
        const data = await postScriptStartRequest(scriptId);
        if (data) {
          dispatch(scriptOneStart(data));
        }
      }
    } catch (e) {
      return console.log(e);
    }
  };
