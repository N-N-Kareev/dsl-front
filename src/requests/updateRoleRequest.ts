import { UpdatedRole } from "../components/AllSubHeaders/AccessSettingsSubHeader/interfaces";
import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType } from "../store/counter/snackBarSlice";
import { store } from "../store/store";

export const updateRoleRequest = async (
  roleId: string,
  updatedRole: UpdatedRole,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);
  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    try {
      const response: Response = await fetch(`${API_URL}/roles/${roleId}`, {
        method: "PUT",
        headers,
        body: JSON.stringify(updatedRole),
      });
      const data = await response.json();
      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "Role updated successfully",
            true,
          ),
        );
        return data;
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
