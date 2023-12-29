export const postScriptStartRequest = async (scriptId: string) => {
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
        `${API_URL}/scripts/${scriptId}/start`,
        {
          method: 'POST',
          headers
        }
      );

      if (response.ok) {
        console.log(response.status);
        return { id: scriptId };
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
