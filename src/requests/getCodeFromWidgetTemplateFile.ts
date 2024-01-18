import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const getCodeFromWidgetTemplateFile = async (
  fileId: string,
  setCodeInFile: React.Dispatch<React.SetStateAction<string>>
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(`${API_URL}/assets/${fileId}`, {
        method: 'GET',
        headers
      });

      const data = await response.text();

      if (response.ok) {
        setCodeInFile(data);
        // store.dispatch(
        //   openSnackBarAction(
        //     SnackType.success,
        //     'File content received successfully',
        //     true
        //   )
        // );
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
