import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const updatingTransmittedParametersRequest = async (
  widgetDraftId: string,
  componentId: string,
  targetId: string,
  action: string,
  parameters: {
    dashboardParameterId: string;
    columnName: string;
  }[],
  cssClass: string,
  data: string,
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
        `${API_URL}/widget_drafts/${widgetDraftId}/components/${componentId}`,
        {
          method: "PATCH",
          headers,
          body: JSON.stringify({
            targetId,
            action,
            parameters,
            cssClass,
            data,
          }),
        },
      );
      const dataResponse = await response.json();
      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Updating the transmitted parameters was successful",
            true,
          ),
        );
        return dataResponse;
      } else {
        store.dispatch(
          openSnackBarAction(SnackType.error, dataResponse.message, true),
        );
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
