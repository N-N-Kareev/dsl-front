import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const getActivityMetadataRequest = async (isAdmin: boolean) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const companyId = sessionStorage.getItem('companyId');
  const userId = sessionStorage.getItem('userId');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(
        isAdmin
          ? `${API_URL}/activity_metadata?companyId=${companyId}`
          : `${API_URL}/activity_metadata?userId=${userId}`,
        {
          method: 'GET',
          headers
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
