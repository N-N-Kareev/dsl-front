export const getActivitiesRequest = async (
  page: number,
  isAdmin: boolean,
  entityType: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const companyId = sessionStorage.getItem('companyId');
  const userId = sessionStorage.getItem('userId');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  const updatedPage = page - 1;

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(
        isAdmin
          ? `${API_URL}/activities?companyId=${companyId}&size=10&page=${updatedPage}&entityType=${
              entityType === 'ALL' ? '' : entityType
            }`
          : `${API_URL}/activities?userId=${userId}&size=10&page=${updatedPage}&entityType=${
              entityType === 'ALL' ? '' : entityType
            }`,
        {
          method: 'GET',
          headers
        }
      );

      const data = await response.json();

      if (response.status === 200) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
