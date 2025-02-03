export const updateMappingConfigurationWidgetDraft = async (
  widgetDraftId: string,
  elementId: string,
  widgetMappingDraftId: string,
  value: string,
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
        `${API_URL}/widget_drafts/${widgetDraftId}/conf/elements/${elementId}?widgetMappingDraftId=${widgetMappingDraftId}`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({
            value,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
