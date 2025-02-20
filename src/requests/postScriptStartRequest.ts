import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType } from "../store/counter/snackBarSlice";
import { store } from "../store/store";

export const postScriptStartRequest = async (scriptId: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) return null;

  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };

  try {
    const response: Response = await fetch(
      `${API_URL}/scripts/${scriptId}/instances?startImmediately=true`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          executionType: "ONCE",
          inputs: [],
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`Failed to start script, status: ${response.status}`);
    }

    const data = await response.json();

    const instanceId: string = data.id;
    if (!instanceId) {
      throw new Error("Execution ID not found in response");
    }

    // Тут статически присваиваем статус
    const containerStatus = "RUNNING";

    store.dispatch(
      openSnackBarAction(
        SnackType.success,
        "The script was successfully started",
        true,
      ),
    );

    return {
      id: scriptId,
      containerStatus,
      instanceId: instanceId,
    };
  } catch (e) {
    store.dispatch(
      openSnackBarAction(SnackType.error, "Oops, something went wrong!", true),
    );
    console.error(e);
    return null;
  }
};
