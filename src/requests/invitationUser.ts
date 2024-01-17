import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const invitationUser = async (
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  roleId: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(`${API_URL}/user_invitations`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          roleId
        })
      });

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            'The user has been successfully invited',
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
