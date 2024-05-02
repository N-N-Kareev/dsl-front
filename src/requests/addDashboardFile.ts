import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const addDashboardFile = async (
  file: File,
  id: string,
  currentDraft?: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };
    const formData = new FormData();

    formData.append('file', file);
    try {
      const response: Response = await fetch(
        `${API_URL}/assets/DASHBOARD/${id}/drafts/${
          currentDraft || id
        }/LOGOS?replace=true`,
        {
          method: 'POST',
          headers,
          body: formData
        }
      );

      const data = await response.json();
      if (response.ok) {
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
