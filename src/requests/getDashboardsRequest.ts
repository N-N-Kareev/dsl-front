import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType } from "../store/counter/snackBarSlice";
import { store } from "../store/store";

export const getDashboardsRequest = async (
  page: number,
  departmentId: string,
  groupId?: string,
  size?: number,
  setLoading?: React.Dispatch<React.SetStateAction<boolean>>,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  const updatedPage = page - 1;

  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        groupId
          ? size
            ? `${API_URL}/dashboards?departmentId=${departmentId}&size=${size}&page=${updatedPage}&groupId=${groupId}`
            : `${API_URL}/dashboards?departmentId=${departmentId}&size=10&page=${updatedPage}&groupId=${groupId}`
          : size
            ? `${API_URL}/dashboards?departmentId=${departmentId}&size=${size}&page=${updatedPage}`
            : `${API_URL}/dashboards?departmentId=${departmentId}&size=10&page=${updatedPage}`,
        {
          method: "GET",
          headers,
        },
      );

      const data = await response.json();

      if (response.ok) {
        if (setLoading) {
          setLoading(false);
        }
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
