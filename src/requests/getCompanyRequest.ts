export const getCompanyRequest = async (redirect: boolean) => {
  const API_URL = process.env.API_URL;
  const accessToken = localStorage.getItem('accessToken');

  if (!accessToken) {
    window.open('http://localhost:8080/');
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

      if (response.status === 200) {
        if (redirect) {
          window.location.href = 'http://localhost:8080/general';
        }
        return data;
      } else {
        window.location.href = 'http://localhost:8080/create_company';
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
