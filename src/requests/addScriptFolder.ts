import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const addScriptFolder = async (
  id: string,
  name: string,
  path: string,
  currentDraft?: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/assets/SCRIPT/${id}/drafts/${
          currentDraft || id
        }/FILES/folder`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            name,
            path
          })
        }
      );

      if (response.ok) {
        return await response.json();
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      throw e;
    }
  }
};
