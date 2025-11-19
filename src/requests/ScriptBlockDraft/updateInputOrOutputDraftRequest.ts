import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const updateInputOrOutputDraftRequest = async (
  scriptBlockDraftId: string,
  inputOrOutpuId: string,
  index: number,
  color: string,
  label: string,
  icon?: string,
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
        `${API_URL}/script_block_drafts/${scriptBlockDraftId}/io/${inputOrOutpuId}`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({
            index,
            color,
            label,
            icon,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(SnackType.success, "Saved successfully", true),
        );

        return data;
      } else {
        store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
