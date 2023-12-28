export const getScriptLogsRequest = async (scriptId: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      console.log(`${API_URL}/scripts/${scriptId}`);
      const response: Response = await fetch(`${API_URL}/scripts/${scriptId}`, {
        method: 'GET',
        headers
      });

      const data = await response.json();

      if (response.status === 200) {
        console.log('getScriptLogs request: 200');
        return data;
      }
    } catch (e) {
      throw new Error();
    }
  }
};
