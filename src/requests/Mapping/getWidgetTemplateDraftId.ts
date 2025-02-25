export const getWidgetTemplateDraftId = async (
  widgetTemplateId: string | undefined,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    try {
      const response = await fetch(`${API_URL}/widget_template_drafts`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          sourceId: widgetTemplateId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        return data.draftId;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
