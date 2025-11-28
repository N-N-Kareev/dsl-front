import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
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
        if (data) {
          dispatch(
            scriptOneStart({
              id: scriptId,
              containerStatus: data.containerStatus,
              instanceId: instanceId,
            }),
          );
        }
      } else return;
    } catch (e) {
      return console.error(e);
    }
  };
