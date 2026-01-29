import { AppDispatch } from "@/src/store/store";
import { getScriptBlockDraftAction } from "./getScriptBlockDraftAction";
import { createElementTabDraftRequest } from "@/src/requests/ScriptBlockDraft/createElementTabDraftRequest";
import { CreateElementDraftDTO } from "@/src/components/ScriptWizard/config/componentTypes";

export interface CreateElementPayload {
  scriptBlockDraftId: string;
  tabId: string;
  element: CreateElementDraftDTO;
}

export const createElementDraftAction =
  ({ scriptBlockDraftId, tabId, element }: CreateElementPayload) =>
  async (dispatch: AppDispatch) => {
    console.log(
      "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!ELEMENT createElementDraftAction",
      element,
    );
    try {
      const data = await createElementTabDraftRequest(
        element,
        tabId,
        scriptBlockDraftId,
      );

      if (data !== null) {
        dispatch(getScriptBlockDraftAction(scriptBlockDraftId));
      }
    } catch (err) {
      console.error("Error creating element:", err);
    }
  };
