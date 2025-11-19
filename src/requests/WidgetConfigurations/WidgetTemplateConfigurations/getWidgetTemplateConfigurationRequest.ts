import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const getWidgetTemplateConfigurationRequest = async (
  widgetTemplateId: string,
  confType: "UI" | "FILTER" | "MAPPING",
  widgetTemplateMappingId?: string,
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
        `${API_URL}/widget_template/${widgetTemplateId}/conf/types/${confType}${widgetTemplateMappingId ? `?widgetTemplateMappingId=${widgetTemplateMappingId}` : ""}`,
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
