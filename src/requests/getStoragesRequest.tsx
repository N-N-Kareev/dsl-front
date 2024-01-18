import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const getStoragesRequest = async (
  page: number,
  departmentId: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  const updatedPage = page - 1;

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/storages?departmentId=${departmentId}&size=10&page=${updatedPage}`,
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
        //     'List of storages received successfully',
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
