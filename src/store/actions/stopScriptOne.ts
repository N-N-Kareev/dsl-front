import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { postScriptStopRequest } from "@/src/requests/postScriptStopRequest";
import { ScriptAction, scriptOneStop } from "../counter/scriptOneSlice";

export const stopScriptOne =
  (
    scriptId: string,
    instanceId: string | null,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptAction>> =>
  async (dispatch): Promise<void | unknown> => {
    if (!instanceId) {
      return;
    }
    try {
      const data = await postScriptStopRequest(scriptId, instanceId);
      if (data) {
        dispatch(
          scriptOneStop({
            id: scriptId,
            containerStatus: data.containerStatus,
            instanceId: instanceId,
          }),
        );
      }
    } catch (e) {
      return console.log(e);
    }
  };
