export const getWidgetTemplatesRequest = async (
  page: number,
  departmentId: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  // const departmentId = sessionStorage.getItem('departmentId');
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
        `${API_URL}/widget_templates?departmentId=${departmentId}&size=10&page=${updatedPage}`,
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
      throw new Error();
    }
  }
};
