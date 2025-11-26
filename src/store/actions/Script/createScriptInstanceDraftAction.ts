import { AppDispatch } from "@/src/store/store";
import { createScriptInstanceDraftRequest } from "@/src/requests/Script/createScriptInstanceDraftRequest";
import { getScriptInstanceDraftAction } from "./getScriptInstanceDraftAction";
import { getScriptInstanceBlockAction } from "./getScriptInstanceBlockAction";
import { getScriptInstanceBlockDraftAction } from "./getScriptInstanceBlockDraftAction";

export const createScriptInstanceDraftAction =
  (scriptId: string, instanceId: string | null) =>
  async (dispatch: AppDispatch) => {
    const draft = await createScriptInstanceDraftRequest(scriptId, instanceId);

    if (draft && draft.draftId) {
      dispatch(getScriptInstanceDraftAction(scriptId, draft.draftId));
      dispatch(getScriptInstanceBlockDraftAction(scriptId, draft.draftId));
      // dispatch(getScriptInstanceBlockAction(scriptId, draft.draftId));
    }
  };
