import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const getActivitiesForDashboardRequest = async (
  page: number,
  departmentId: string,
  dashboardId: string,
  action?: string,
  fromDate?: string,
  toDate?: string,
  setPage?: React.Dispatch<React.SetStateAction<number>>,
  setLoading?: React.Dispatch<React.SetStateAction<boolean>>,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");
  const userId = sessionStorage.getItem("userId");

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
        `${API_URL}/activities?page=${updatedPage}&size=10&departmentId=${departmentId}&userId=${userId}&entityId=${dashboardId}`,
        { method: "GET", headers },
      );

      const data = await response.json();
      if (response.ok) {
        if (setLoading) {
          setLoading(false);
        }
        if (setPage) {
          setPage(1);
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
