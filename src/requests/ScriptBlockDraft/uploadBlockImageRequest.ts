import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const uploadBlockImageRequest = async (
  scriptBlockId: string,
  scriptBlockDraftId: string,
  file: File,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response: Response = await fetch(
        `${API_URL}/assets/SCRIPT_BLOCK/${scriptBlockId}/drafts/${scriptBlockDraftId}/LOGOS/upload?replace=true`,
        {
          method: "POST",
          headers,
          body: formData,
        },
      );

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Logo added successfully",
            true,
          ),
        );
      } else {
        store.dispatch(
          openSnackBarAction(SnackType.error, "No logo added", true),
        );
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
