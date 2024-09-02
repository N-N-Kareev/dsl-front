export const addWidgetMapping = async (
  widgetTemplateDraftId: string, body: any
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  const headers = {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json'
  };

  try {
    const response: Response = await fetch(
      `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/mappings`,
      {
        method: 'POST',
        body: JSON.stringify(body),
        headers,
      }
    );

    const data = await response.json();

    if (response.ok) {
      return data
    }
  } catch (e) {

    return console.log(e);
  }
}
