import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const getWidgetDraftConfigurationRequest = async (
  widgetDraftId: string,
  confType: "UI" | "FILTER" | "MAPPING",
  widgetMappingDraftId?: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_drafts/${widgetDraftId}/conf/types/${confType}${widgetMappingDraftId ? `?widgetMappingDraftId=${widgetMappingDraftId}` : ""}`,
        {
          method: "GET",
          headers,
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
