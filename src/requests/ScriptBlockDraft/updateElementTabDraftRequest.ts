import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const updateElementTabDraftRequest = async (
  scriptBlockDraftId: string,
  elementId: string,
  x: number,
  y: number,
  text?: string,
  name?: string,
  width?: number,
  height?: number,
  metadata?: Record<string, any>,
  value?: Record<string, any>,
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
        `${API_URL}/script_block_drafts/${scriptBlockDraftId}/elements/${elementId}`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({
            metadata: { ...metadata, text },
            value,
            name,
            x,
            y,
            width,
            height,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        return data;
      } else {
        store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
