import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const addScriptFile = async (
  file: File,
  id: string,
  filePath: string,
  currentDraft?: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };
    const formData = new FormData();

    formData.append('file', file);
    try {
      const response: Response = await fetch(
        `${API_URL}/assets/SCRIPT/${id}/drafts/${
          currentDraft || id
        }/FILES?replace=false&path=${filePath}`,
        {
          method: 'POST',
          headers,
          body: formData
        }
      );

      const data = await response.json();
      if (response.ok) {
        // store.dispatch(
        //   openSnackBarAction(SnackType.success, 'File added successfully', true)
        // );
        console.log(data)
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
//
