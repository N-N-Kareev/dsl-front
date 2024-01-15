export const updateWidgetTemplateDraftRequest = async (
  widgetTemplateDraftId: string,
  name: string,
  description: string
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
      const response: Response = await fetch(
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}?publish=true`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            name,
            description
          })
        }
      );

      const data = await response.json();

      if (response.status === 200) {
        alert('widget draft updated');
        return data;
      } else {
        alert(data.message);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
