import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { getScriptInstancesRequest } from "@/src/requests/Script/getScriptInstancesRequest";
import {
  getScriptInstances,
  ScriptInstances,
} from "../../counter/scriptInstancesSlice";

export const getScriptInstanceAction =
  (
    scriptId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptInstances>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getScriptInstancesRequest(scriptId);
      if (data !== null) {
        dispatch(getScriptInstances(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
