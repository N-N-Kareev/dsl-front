import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { ScriptAction, scriptStart } from "../counter/scriptsSlice";
import { postScriptStartRequest } from "@/src/requests/postScriptStartRequest";

export const startScript =
  (
    scriptId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptAction>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await postScriptStartRequest(scriptId);
      console.log("START SCRIPT:", data);
      if (data) {
        dispatch(scriptStart(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
