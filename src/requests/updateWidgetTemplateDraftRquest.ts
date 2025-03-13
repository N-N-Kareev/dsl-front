import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType } from "../store/counter/snackBarSlice";
import { store } from "../store/store";
import { createWidgetTemplateDraftRequest } from "./createWidgetTemplateDrawtRequest";

export const updateWidgetTemplateDraftRequest = async (
  widgetTemplateDraftId: string,
  name: string,
  description: string,
  departmentId: string | null,
  groupId: string,
  publicOrAutorization: boolean,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}?publish=true`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({
            name,
            description,
            groupId,
            publicAccess: publicOrAutorization,
          }),
        },
      );

      const data = await response.json();

      if (response.status !== 500 && response.ok && departmentId) {
        const draftData = await createWidgetTemplateDraftRequest(
          departmentId,
          data.sourceId,
        );
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "The widget has been successfully updated and published",
            true,
          ),
        );
        return draftData;
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(
          SnackType.error,
          "Oops, something went wrong!",
          true,
        ),
      );
      return console.log(e);
    }
  }
};
