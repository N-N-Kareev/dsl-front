import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const updateUserRequest = async (
  userDraftId: string,
  firstName: string,
  lastName: string,
  email: string,
  phone: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const roleId = sessionStorage.getItem('roleId');

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/user_drafts/${userDraftId}?publish=true`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({ firstName, lastName, email, phone, roleId })
        }
      );

      if (response.ok) {
        const responseUser: Response = await fetch(`${API_URL}/users/me`, {
          method: 'GET',
          headers
        });

        const dataUser = await responseUser.json();

        if (responseUser.status === 200) {
          store.dispatch(
            openSnackBarAction(
              SnackType.success,
              'User updated successfully',
              true
            )
          );
          return dataUser;
        }
      } else {
        return null;
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
