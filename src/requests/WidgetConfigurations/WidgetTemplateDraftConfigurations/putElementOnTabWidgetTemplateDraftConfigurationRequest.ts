import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const putElementOnTabWidgetTemplateDraftConfigurationRequest = async (
  widgetTemplateDraftId: string,
  tabId: string,
  type: string,
  metadata: {},
  name: string,
  x: number,
  y: number,
  width: number,
  height: number,
  value: {},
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
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/conf/sections/tabs/${tabId}/elements`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            type,
            metadata,
            name,
            x,
            y,
            width,
            height,
            value,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Put element on tab successfully!",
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
