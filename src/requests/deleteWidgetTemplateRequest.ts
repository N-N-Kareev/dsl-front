import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const deleteWidgetTemplateRequest = async (
  widgetTemplateId: string | null,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      await fetch(
        `${API_URL}/widget_templates/${widgetTemplateId}`,
        {
          method: 'DELETE',
          headers,
        }
      );


      store.dispatch(
        openSnackBarAction(
          SnackType.success,
          'The widget has been successfully delete',
          true
        )
      )
    } catch (e) {
      console.log(e)
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
