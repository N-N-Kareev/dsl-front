export const updateWidgetTemplateRequest = async (
  widgetTemplateId: string | null,
  name: string,
  description: string,
  svg: string,
  html: string,
  js: string,
  cssContent: string,
  cssClass: string,
  data: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    console.log(cssContent);

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_templates/${widgetTemplateId}`,
        {
          method: 'PATCH',
          headers,
          body: JSON.stringify({
            name,
            description,
            svg,
            html,
            js,
            css: cssContent,
            cssClass,
            data
          })
        }
      );

      const obj = await response.json();

      console.log('obj', obj);

      if (response.status === 200) {
        return obj;
      }
    } catch (e) {
      throw new Error();
    }
  }
};
