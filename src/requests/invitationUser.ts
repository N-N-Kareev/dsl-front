export const invitationUser = async (
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  roleId: string
) => {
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
      const response: Response = await fetch(`${API_URL}/user_invitations`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          roleId
        })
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
