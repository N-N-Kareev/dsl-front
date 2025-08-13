import { AppDispatch } from "@/src/store/store";
import { getScriptBlockDraftAction } from "./getScriptBlockDraftAction";
import { createElementTabDraftRequest } from "@/src/requests/ScriptBlockDraft/createElementTabDraftRequest";

export interface CreateElementDraftDTO {
  type:
    | "LABEL"
    | "TEXT"
    | "COLOR"
    | "SELECT"
    | "NUMBER"
    | "RANGE"
    | "CHECKBOX"
    | "TOGGLE"
    | "FILE"
    | unknown;
  metadata: Record<string, any>;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  value: any;
}
export interface CreateElementPayload {
  scriptBlockDraftId: string;
  tabId: string;
  element: CreateElementDraftDTO;
}

export const createElementDraftAction =
  ({ scriptBlockDraftId, tabId, element }: CreateElementPayload) =>
  async (dispatch: AppDispatch) => {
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
