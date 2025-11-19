import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const updateConfigurationValueWidgetTemplateConfigurationRequest =
  async (
    widgetTemplateId: string,
    elementId: string,
    value: string,
    widgetTemplateMappingId?: string,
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
          `${API_URL}/widget_template/${widgetTemplateId}/conf/elements/${elementId}${widgetTemplateMappingId ? `?widgetTemplateMappingId=${widgetTemplateMappingId}` : ""}`,
          {
            method: "PUT",
            headers,
            body: JSON.stringify({
              value,
            }),
          },
        );
        const data = await response.json();
        if (response.ok) {
          store.dispatch(
            openSnackBarAction(
              SnackType.success,
              "Update configuration value successfully!",
              true,
            ),
          );
          return data;
        } else {
          store.dispatch(
            openSnackBarAction(SnackType.error, data.message, true),
          );
        }
      } catch (e) {
        return console.log(e);
      }
    }
  };
