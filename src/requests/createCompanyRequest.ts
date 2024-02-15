import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const createCompanyRequest = async (
  name: string,
  email: string,
  phone: string,
  address: string,
  website: string,
  sinlePage: boolean,
  handleClose?: () => void
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const draftId = sessionStorage.getItem('companyDraftId');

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
        `${API_URL}/company_drafts/${draftId}?publish=true`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({ name, email, phone, address, website })
        }
      );

      if (response.ok) {
        if (sinlePage) {
          window.location.href = `${process.env.NEXT_PUBLIC_REDIRECT_URL}general`;
        }
        if (handleClose) {
          handleClose();
        }

        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            'The company was successfully published',
            true
          )
        );
        const getCompanyRequest = await fetch(`${API_URL}/companies/my`, {
          headers,
          method: 'GET'
        });

        const getCompanyData = getCompanyRequest.json();

        if (getCompanyRequest.ok) {
          return getCompanyData;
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
