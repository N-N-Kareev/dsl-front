import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { Component } from "@/src/store/counter/componentSlice";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const updateComponentDraft = async (
  componentDraftId: string,
  data: Component,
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
        `${API_URL}/component_drafts/${componentDraftId}`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({ ...data }),
        },
      );

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "The component was successfully created",
            true,
          ),
        );
        return response.ok;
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
