export const createWidgetTemplateDraftRequest = async (
  departmentId: string,
  widgetTemplateId?: string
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
        `${API_URL}/widget_template_drafts`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            departmentId: departmentId,
            sourceId: widgetTemplateId
          })
        }
      );

      const data = await response.json();

      if (response.status === 200) {
        // alert('widget draft created');
        console.log('widget draft created');

        return data;
      } else {
        alert(data.message);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
