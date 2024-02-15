import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const addDepartmentLogo = async (
  file: File,
  draftId: string,
  departmentId?: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response: Response = await fetch(
        departmentId
          ? `${API_URL}/assets/DEPARTMENT/${departmentId}/drafts/${draftId}/LOGOS?replace=true`
          : `${API_URL}/assets/DEPARTMENT/${draftId}/drafts/${draftId}/LOGOS?replace=true`,
        {
          method: 'POST',
          headers,
          body: formData
        }
      );

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(SnackType.success, 'Logo added successfully', true)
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
