export const postScriptStopRequest = async (scriptId: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/scripts/${scriptId}/stop`,
        {
          method: 'POST',
          headers
        }
      );

      const statusText = await response.statusText;

      if (statusText === 'OK') {
        return statusText;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
