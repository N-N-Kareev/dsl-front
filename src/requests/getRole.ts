export const getRole = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(`${API_URL}/roles`, {
        method: 'GET',
        headers
      });

      const data = await response.json();

      if (response.status === 200) {
        const role = data.content[0];
        sessionStorage.setItem('roleId', role.id);
        sessionStorage.setItem('roleName', role.name);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
