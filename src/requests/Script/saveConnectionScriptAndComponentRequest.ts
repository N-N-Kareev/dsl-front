import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const saveConnectionScriptAndComponentRequest = async (
  widgetDraftId: string,
  componentId: string,
  scriptInstanceId: string,
  outputScriptBlockIoId: string,
  initiatorAction: string,
  initiatorWidgetDraftId: string,
  initiatorComponentId: string,
  inputScriptBlockIoId: string,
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
        `${API_URL}/widget_drafts/${widgetDraftId}/components/${componentId}/connect_script_instance`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            scriptInstanceId,
            outputScriptBlockIoId,
            initiatorAction,
            initiatorWidgetDraftId,
            initiatorComponentId,
            inputScriptBlockIoId,
          }),
        },
      );
      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Successfully connected!",
            true,
          ),
        );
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
