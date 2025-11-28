import { ThunkAction } from "@reduxjs/toolkit";
import { PayloadAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { addInstanceToScript } from "../../counter/scriptsSlice";
import { Instance } from "../../counter/instancesSlise";
import { createScriptInstanceRequest } from "@/src/requests/Script/createScriptInstanceRequest";

export const createScriptInstanceAction =
  (
    scriptId: string,
    body: any,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<any>> =>
  async (dispatch): Promise<void> => {
    const instance: Instance | null = await createScriptInstanceRequest(
      scriptId,
      body,
    );

    if (!instance) return;

    dispatch(
      addInstanceToScript({
        scriptId,
        instance,
      }),
    );
  };
