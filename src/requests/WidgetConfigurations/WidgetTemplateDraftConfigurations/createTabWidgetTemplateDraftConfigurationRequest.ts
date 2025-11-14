import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const createTabWidgetTemplateDraftConfigurationRequest = async (
  widgetTemplateDraftId: string,
  sectionId: string,
  name: string,
  index: number,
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
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/conf/sections/${sectionId}/tabs`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            name,
            index,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Create tab successfully!",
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
