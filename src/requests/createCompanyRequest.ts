export const createCompanyRequest = async (
  name: string,
  email: string,
  phone: string,
  address: string,
  website: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(`${API_URL}/companies`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ name, email, phone, address, website })
      });

      const data = await response.json();

      if (response.status === 200) {
        return data;
      } else {
        if ( window.location.href === `${process.env.NEXT_PUBLIC_REDIRECT_URL}create_company`) return null
        window.location.href = `${process.env.NEXT_PUBLIC_REDIRECT_URL}create_company`;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
