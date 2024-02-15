import { getUserDraft } from '../store/actions/getUserDraft';
import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const addUserAvatar = async (
  file: File,
  sourceId: string,
  userDraftId: string,
  setUserAvatar: React.Dispatch<React.SetStateAction<string>>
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
        `${API_URL}/assets/USER/${sourceId}/drafts/${userDraftId}/LOGOS?replace=true`,
        {
          method: 'POST',
          headers,
          body: formData
        }
      );

      const data = await response.json();

      if (response.ok) {
        setUserAvatar(
          `${API_URL}/assets/${data.content[data.content.length - 1].id}`
        );
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            'Avatar added successfully',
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
