import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const updateWidgetTemplateRequest = async (
  widgetTemplateId: string | null,
  name: string,
  description: string,
  svg: string,
  html: string,
  js: string,
  cssContent: string,
  cssClass: string,
  data: string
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

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_templates/${widgetTemplateId}`,
        {
          method: 'PATCH',
          headers,
          body: JSON.stringify({
            name,
            description,
            svg,
            html,
            js,
            css: cssContent,
            cssClass,
            data
          })
        }
      );

      const obj = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            'The widget has been successfully updated and published',
            true
          )
        );
        return obj;
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
