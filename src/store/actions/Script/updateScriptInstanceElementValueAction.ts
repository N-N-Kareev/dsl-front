import { updateScriptInstanceElementValueRequest } from "@/src/requests/Script/updateScriptInstanceElementValueRequest";
import { AppDispatch } from "@/src/store/store";
import { getScriptInstanceDraftAction } from "./getScriptInstanceDraftAction";

export const updateScriptInstanceElementValueAction =
  (scriptId: string, instanceDraftId: string, elementId: string, value: any) =>
  async (dispatch: AppDispatch) => {
    const updated = await updateScriptInstanceElementValueRequest(
      scriptId,
      instanceDraftId,
      elementId,
      value,
    );

    if (updated) {
      dispatch(getScriptInstanceDraftAction(scriptId, instanceDraftId));
    }
  };
