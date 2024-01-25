import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const createDepartmentRequest = async (
  name: string,
  departmnetDraftId: string | null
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

    const headersDepartment = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/department_drafts/${departmnetDraftId}?publish=true`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            name
          })
        }
      );

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        const responseDepartment: Response = await fetch(
          `${API_URL}/departments/${data.sourceId}`,
          {
            method: 'GET',
            headers: headersDepartment
          }
        );

        const dataDepartment = await responseDepartment.json();
        console.log(dataDepartment);

        if (responseDepartment.ok) {
          store.dispatch(
            openSnackBarAction(
              SnackType.success,
              'Department successfully published',
              true
            )
          );
          return dataDepartment;
        }
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
