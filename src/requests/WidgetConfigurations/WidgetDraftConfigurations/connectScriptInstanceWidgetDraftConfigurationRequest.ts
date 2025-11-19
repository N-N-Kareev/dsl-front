import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const connectScriptInstanceWidgetDraftConfigurationRequest = async (
  widgetDraftId: string,
  elementId: string,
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
        `${API_URL}widget_drafts/${widgetDraftId}/conf/elements/${elementId}/connect_script_instance`,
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

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Connect script instance for fill component successfull!",
            true,
          ),
        );
      } else {
        store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
