import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType } from "../store/counter/snackBarSlice";
import { store } from "../store/store";

export const postScriptStopRequest = async (
  scriptId: string,
  instanceId: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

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
        `${API_URL}/scripts/${scriptId}/instances/${instanceId}/stop`,
        {
          method: "POST",
          headers,
        },
      );

      if (response.status === 202) {
        const getScriptResponse: Response = await fetch(
          `${API_URL}/scripts/${scriptId}`,
          {
            method: "GET",
            headers,
          },
        );

        const data = await getScriptResponse.json();

        if (getScriptResponse.ok) {
          store.dispatch(
            openSnackBarAction(
              SnackType.success,
              "The script was successfully stoped",
              true,
            ),
          );
          return {
            id: data.id,
            containerStatus: data.containerStatus,
            instanceId: null,
          };
        }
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
