import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const getScriptLogsRequest = async (scriptId: string) => {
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
      const response: Response = await fetch(
        `${API_URL}/scripts/${scriptId}/logs?size=9999`,
        {
          method: 'GET',
          headers
        }
      );

      const data = await response.json();

      if (response.ok) {
        // store.dispatch(
        //   openSnackBarAction(
        //     SnackType.success,
        //     'Script logs successfully received',
        //     true
        //   )
        // );
        return data;
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      throw new Error();
    }
  }
};
