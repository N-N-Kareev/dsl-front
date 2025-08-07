import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";
import { WidgetGeneratorMapping, WidgetGeneratorSettings } from "./interfaces";

export const updateWidgetGeneratorRequest = async (
  id: string,
  type: string,
  name: string,
  mappings: WidgetGeneratorMapping[],
  settings: WidgetGeneratorSettings,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_generators/${id}`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({
            type,
            name,
            mappings,
            settings,
          }),
        },
      );
      const data = await response.json();
      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Widget slice updated successfully",
            true,
          ),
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
