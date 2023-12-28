export const postScriptStopRequest = async ({
  scriptId
}: {
  scriptId: string;
}) => {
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

    //https://app.wizquant.com/lowcode/dashboard-service/api/v1
    ///scripts/52b6ffd1-0a20-4552-b02b-702137211495/stop

    try {
      const response: Response = await fetch(
        `${API_URL}/scripts/${scriptId}/stop`,
        {
          method: 'POST',
          headers
        }
      );

      const data = await response.json();

      if (response.status === 202) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
