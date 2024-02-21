import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const createGroupRequest = async (
  name: string,
  groupType: string,
  departmentId: string | null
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

    const headersDepartment = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/departments/${departmentId}/group_types/${groupType}`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            name
          })
        }
      );

      const data = await response.json();
        console.log(data)
      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            'Group successfully created',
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
