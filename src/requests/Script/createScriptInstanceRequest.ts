import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const createScriptInstanceRequest = async (
  scriptId: string,
  body: any,
  startImmediately: boolean = false,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) return null;

  try {
    const res = await fetch(
      `${API_URL}/scripts/${scriptId}/instances?startImmediately=${startImmediately}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      },
    );

    const data = await res.json();
    if (res.ok) return data;

    console.error("Failed to create script instance:", data.message);
    store.dispatch(
      openSnackBarAction(
        SnackType.error,
        data?.message || "Failed to create script instance",
        true,
      ),
    );
    return null;
  } catch (err) {
    console.error("Network error creating instance:", err);
    store.dispatch(
      openSnackBarAction(
        SnackType.error,
        `Network error creating instance: ${err}`,
        true,
      ),
    );
    return null;
  }
};
