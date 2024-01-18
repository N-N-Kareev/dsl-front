import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const getToken = async (codeInUrl: string | null) => {
  const wizquantUrl = String(process.env.NEXT_PUBLIC_WIZQUANT_URL);
  const clientId = String(process.env.NEXT_PUBLIC_CLIENT_ID);
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);
  try {
    if (codeInUrl) {
      const response = await fetch(wizquantUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
        },
        body: new URLSearchParams({
          code: codeInUrl,
          grant_type: 'authorization_code',
          client_id: clientId,
          redirect_uri: redirectUrl
        })
      });
      if (response.ok) {
        const data = await response.json();
        sessionStorage.setItem('accessToken', data.access_token);
        // window.location.href = redirectUrl;
        // store.dispatch(
        //   openSnackBarAction(
        //     SnackType.success,
        //     'Token received successfully',
        //     true
        //   )
        // );
      }
    }
  } catch (error) {
    store.dispatch(
      openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
    );
    console.error('Error fetching data:', error);
  }
};
