import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { CreateElementDraftDTO } from "@/src/store/actions/ScriptBlockDraft/CreateElementDraftAction";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const createElementTabDraftRequest = async (
  element: CreateElementDraftDTO,
  tabId: string,
  scriptBlockDraftId: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  console.log(
    "отправляем данные: element:",
    element,
    "tabId:",
    tabId,
    "scriptBlockDraftId:",
    scriptBlockDraftId,
  );

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/script_block_drafts/${scriptBlockDraftId}/sections/tabs/${tabId}/elements`,
        {
          method: "POST",
          headers,
          body: JSON.stringify(element),
        },
      );

      const data = await response.json();

      if (response.ok) {
        return data;
      } else {
        store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
