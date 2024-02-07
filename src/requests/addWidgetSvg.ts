import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const addWidgetSvg = async (
  file: File,
  sourceId: string,
  draftId: string,
  setUserAvatar: React.Dispatch<React.SetStateAction<string>>,
  isScript:boolean
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    const formData = new FormData();
    formData.append('file', file);
     console.log(sourceId,
      draftId)
    try {
      const response: Response = await fetch(
        `${API_URL}/assets/${isScript ?'SCRIPT' : 'WIDGET_TEMPLATE'}/${sourceId || draftId}/drafts/${draftId}/LOGOS?replace=true`,
        {
          method: 'POST',
          headers,
          body: formData
        }
      );

      const data = await response.json();
      console.log({data})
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
