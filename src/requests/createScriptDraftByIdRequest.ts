import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const createScriptDraftByIdRequest = async (
  departmentId: string,
  sourceId: string,
  groupId: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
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
          departmentId,
          sourceId,
          groupId
        })
      });

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            'The script draft has been successfully created',
            true
          )
        );
        return data;
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
