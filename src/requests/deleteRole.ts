import { UpdatedRole } from '../components/AllSubHeaders/AccessSettingsSubHeader/interfaces';
import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const deleteRole = async (
  roleId: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };
    try {
      const response: Response = await fetch(`${API_URL}/roles/${roleId}`, {
        method: 'DELETE',
        headers,
      });
      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            'Role deleted successfully',
            true
          )
        );
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
