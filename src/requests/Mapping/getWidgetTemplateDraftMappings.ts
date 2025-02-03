export const getWidgetTemplateDraftMappings = async (
  widgetTemplateDraftId: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };

  try {
    const response: Response = await fetch(
      `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/mappings`,
      {
        method: "GET",
        headers,
      },
    );

    const data = await response.json();

    console.log("getWidgetTemplateDraftMappings", data);

    if (response.ok) {
      return data;
    }
  } catch (e) {
    return console.log(e);
  }
};
