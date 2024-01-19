import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const createUserDraftWithIdRequest = async (
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const userId = sessionStorage.getItem('userId');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(`${API_URL}/user_drafts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          sourceId: userId
        })
      });

      const data = await response.json();

      if (response.ok) {
        setOpen(true);
        // store.dispatch(
        //   openSnackBarAction(
        //     SnackType.success,
        //     'User draft has been successfully created',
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
