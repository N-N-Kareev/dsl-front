import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const createScriptInstanceDraftRequest = async (
  scriptId: string,
  sourceId: string | null,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) return null;

  try {
    const res = await fetch(`${API_URL}/scripts/${scriptId}/instance_drafts`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sourceId: sourceId || "" }),
    });

    const data = await res.json();
    if (res.ok) return data;

    console.error("Failed to create script instance draft:", data.message);
    return null;
  } catch (err) {
    store.dispatch(
      openSnackBarAction(
        SnackType.error,
        `Network error creating instance draft: ${err}`,
        true,
      ),
    );
    return console.error("Network error creating instance draft:", err);
  }
};
