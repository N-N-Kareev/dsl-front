import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const deleteElementWidgetTemplateDraftConfigurationRequest = async (
  widgetTemplateDraftId: string,
  elementId: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };
    try {
      const response: Response = await fetch(
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/conf/elements/${elementId}`,
        {
          method: "DELETE",
          headers,
        },
      );
      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Delete element successfully",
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
