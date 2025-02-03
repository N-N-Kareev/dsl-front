export const createConfigurationSection = async (
  type: string,
  widgetTemplateMappingDraftId: string,
  index: number,
  name: string,
  columns: number,
  rows: number,
  widgetTemplateDraftId: string,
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
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/conf/sections`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            type: type,
            widgetTemplateMappingDraftId: widgetTemplateMappingDraftId,
            index: index,
            name: name,
            columns: columns,
            rows: rows,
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
