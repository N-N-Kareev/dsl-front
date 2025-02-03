export const getMappindConfigurationWidgetTemplateDraft = async (
  widgetTemplateDraftId: string,
  widgetTemplateMappingDraftId: string,
) => {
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
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/conf/types/MAPPING?widgetTemplateMappingDraftId=${widgetTemplateMappingDraftId}`,
        {
          method: "GET",
          headers,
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
