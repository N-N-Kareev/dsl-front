import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { postScriptPauseRequest } from "@/src/requests/postScriptPauseRequest";
import { ScriptAction, scriptOnePause } from "../counter/scriptOneSlice";

export const pauseScriptOne =
  (
    scriptId: string,
    instanceId: string | null,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptAction>> =>
  async (dispatch): Promise<void | unknown> => {
    if (!instanceId) {
      return;
    }
    try {
      const data = await postScriptPauseRequest(scriptId, instanceId);
      if (data) {
        dispatch(
          scriptOnePause({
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
