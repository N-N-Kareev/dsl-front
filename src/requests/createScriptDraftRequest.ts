import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType, openSnackBar } from "../store/counter/snackBarSlice";
import { store } from "../store/store";

export const createScriptDraftRequest = async (departmentId: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(`${API_URL}/script_drafts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          departmentId
        })
      });

      const data = await response.json();
      if (response.status === 200) {
        store.dispatch(openSnackBarAction(SnackType.success, 'file draft create', true))
        return data;
      } else {
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
