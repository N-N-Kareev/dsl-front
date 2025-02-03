export const updateWidgetTemplateDraftMapping = async (
  widgetTemplateDraftId: string,
  widgetTemplateMappingDraftId: string,
  types: string[],
  multiple: boolean,
  twoWayBinding: boolean,
  required: boolean,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/mappings/${widgetTemplateMappingDraftId}`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({
            types,
            multiple,
            twoWayBinding,
            required,
          }),
        },
      );

      const data = await response.json();

      console.log("updateWidgetTemplateDraftMapping", data);

      if (response.ok) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
