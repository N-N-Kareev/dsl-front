export const createCompanyRequest = async (
  name: string,
  email: string,
  phone: string,
  address: string,
  website: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const draftId = sessionStorage.getItem('companyDraftId');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/company_drafts/${draftId}?publish=true`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({ name, email, phone, address, website })
        }
      );

      const data = await response.json();

      if (response.status === 200) {
        window.location.href = `${process.env.NEXT_PUBLIC_REDIRECT_URL}general`;
        return data;
      } else {
        alert(data.message);
        return null;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
