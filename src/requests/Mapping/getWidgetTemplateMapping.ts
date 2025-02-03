export const getWidgetTemplateMapping = async (widgetTemplateId: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_templates/${widgetTemplateId}`,
        {
          method: "GET",
          headers,
        },
      );
      const data = await response.json();
      console.log("getWidgetTemplateMappingId", data);

      if (response.ok) {
        return data.mappings;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
