import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const getWidgetSvg = async (
  sourceId: string,
  draftId: string,
  setUserAvatar: React.Dispatch<React.SetStateAction<string>>,
  isScript: boolean,
  isNewWidget?: boolean
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
// if (!isNewWidget) {
//     setUserAvatar('')
// }
  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };
    try {
      const response: Response = await fetch(
        `${API_URL}/assets/${isScript ?'SCRIPT' : 'WIDGET_TEMPLATE'}/${sourceId}/drafts/${draftId}/LOGOS`,
        {
          method: 'GET',
          headers,
        }
      );

      const data = await response.json();
      console.log(data)
      if (response.ok) {
        if (!data.content.length) {
            setUserAvatar('')
            return
        }
        setUserAvatar(
          `${API_URL}/assets/${data.content[data.content.length - 1].id}`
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
