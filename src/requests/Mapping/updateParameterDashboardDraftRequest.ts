import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const updateParameterDashboardDraftRequest = async (
  dashboardParameterDraftId: string,
  name: string,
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
        `${API_URL}/dashboard_parameter_drafts/${dashboardParameterDraftId}`,
        {
          method: "PATCH",
          headers,
          body: JSON.stringify({
            name,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Dashboard parameter successfully updated!",
            true,
          ),
        );
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
