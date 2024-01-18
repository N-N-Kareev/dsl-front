import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const checkRole = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const roleId = sessionStorage.getItem('roleId');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(`${API_URL}/roles/${roleId}`, {
        method: 'GET',
        headers
      });

      const data = await response.json();

      if (response.ok) {
        // store.dispatch(
        //   openSnackBarAction(
        //     SnackType.success,
        //     'Role successfully received',
        //     true
        //   )
        // );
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
