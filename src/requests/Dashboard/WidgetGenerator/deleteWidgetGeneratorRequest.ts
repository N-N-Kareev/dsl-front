import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const deleteWidgetGeneratorRequest = async (id: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_generators/${id}`,
        {
          method: "DELETE",
          headers,
        },
      );

      if (response.ok) {
        console.log("ok!");
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Widget slice successfully removed",
            true,
          ),
        );

        return true;
      } else {
        const data = await response.json();
        store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
        return false;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
