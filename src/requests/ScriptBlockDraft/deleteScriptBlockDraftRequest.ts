import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const deleteScriptBlockDraftRequest = async (
  scriptBlockDraftId: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/script_block_drafts/${scriptBlockDraftId}`,
        {
          method: "DELETE",
          headers,
        },
      );
      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Script Block successfully removed",
            true,
          ),
        );
        return true;
      } else {
        const data = await response.json();

        store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
