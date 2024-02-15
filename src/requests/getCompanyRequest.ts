export const getCompanyRequest = async (redirect: boolean) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken && !redirect) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(`${API_URL}/companies/my`, {
        method: 'GET',
        headers
      });

      const data = await response.json();
      console.log(data)
      if (response.ok) {
        if (redirect) {
          window.location.href = `${redirectUrl}general`;
        }
        sessionStorage.setItem('companyId', data.id);
        return data;
      } else {
        if (window.location.href === `${redirectUrl}create_company`)
          return null;
        window.location.href = `${redirectUrl}create_company`;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
