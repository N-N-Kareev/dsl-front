import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const addCompanyLogo = async (file: File, sourceId?: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const draftId = sessionStorage.getItem('companyDraftId');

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
        sourceId
          ? `${API_URL}/assets/COMPANY/${sourceId}/drafts/${draftId}/LOGOS?replace=true`
          : `${API_URL}/assets/COMPANY/${draftId}/drafts/${draftId}/LOGOS?replace=true`,
        {
          method: 'POST',
          headers,
          body: formData
        }
      );

      const data = await response.json();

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
