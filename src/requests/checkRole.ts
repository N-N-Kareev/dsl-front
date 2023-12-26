export const checkRole = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const roleId = sessionStorage.getItem('roleId');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(`${API_URL}/roles/${roleId}`, {
        method: 'GET',
        headers
      });

      const data = await response.json();

      if (response.status === 200) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
