import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { getIOScript, IOScript } from "../../counter/ioScriptSlice";
import { getIOScriptRequest } from "@/src/requests/Script/getIOScriptRequest";

export const getIOScriptAction =
  (
    scriptId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<IOScript>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      console.log("Script ID", scriptId);
      const data = await getIOScriptRequest(scriptId);
      if (data !== null) {
        dispatch(getIOScript(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
