import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const createSectionWidgetTemplateDraftConfigurationRequest = async (
  widgetTemplateDraftId: string,
  type: "UI" | "FILTER" | "MAPPING",
  index: number,
  name: string,
  columns: number,
  rows: number,
  widgetTemplateMappingDraftId?: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/conf/sections`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            type,
            widgetTemplateMappingDraftId,
            index,
            name,
            columns,
            rows,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Create section successfully!",
            true,
          ),
        );
        return data;
      } else {
        store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
