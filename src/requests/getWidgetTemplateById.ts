export const getWidgetTemplateById = async (
  widgetTemplateId: string | null
) => {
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
      const response: Response = await fetch(
        `${API_URL}/widget_templates/${widgetTemplateId}`,
        {
          method: 'GET',
          headers
        }
      );

      const data = await response.json();

      console.log(data);

      if (response.status === 200) {
        return data;
      }
    } catch (e) {
      throw new Error();
    }
  }
};
