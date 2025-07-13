import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const deleteMappingWidgetDraft = async (
  widgetDraftId: string | undefined,
  widgetMappingDraftId: string | undefined,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_drafts/${widgetDraftId}/mappings/${widgetMappingDraftId}`,
        {
          method: "DELETE",
          headers,
        },
      );
      if (response.ok) {
        return widgetMappingDraftId;
      } else {
        const data = await response.json();
        store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
        return null;
      }
    } catch (e) {
      console.log(e);
      return null;
    }
  }
};
