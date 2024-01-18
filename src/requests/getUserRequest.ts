import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const getUserRequest = async () => {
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
      const response: Response = await fetch(`${API_URL}/users/me`, {
        method: 'GET',
        headers
      });

      const data = await response.json();

      if (response.ok) {
        sessionStorage.setItem('roleId', data.roleId);
        sessionStorage.setItem('userId', data.id);
        // store.dispatch(
        //   openSnackBarAction(
        //     SnackType.success,
        //     'User data received successfully',
        //     true
        //   )
        // );
        return data;
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log('user error', e);
    }
  }
};
