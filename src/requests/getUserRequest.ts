export const getUserRequest = async () => {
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
      const response: Response = await fetch(`${API_URL}/users/me`, {
        method: 'GET',
        headers
      });

      const data = await response.json();

      if (response.status === 200) {
        sessionStorage.setItem('roleId', data.roleId);
        sessionStorage.setItem('userId', data.id);
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
