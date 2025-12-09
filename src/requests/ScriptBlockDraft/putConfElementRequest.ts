import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const putConfElementRequest = async (
  scriptBlockDraftId: string,
  tabId: string,
  type: string,
  // text: string,
  name: string,
  x: number,
  y: number,
  width: number,
  height: number,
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
        `${API_URL}/script_block_drafts/${scriptBlockDraftId}/sections/tabs/${tabId}/elements`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            type,
            metadata: {
              // text,
            },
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
