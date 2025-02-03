export const createMappingWidgetDraft = async (
  widgetTemplateMappingId: string,
  index: number,
  storageId: string,
  tableName: string,
  columnName: string,
  widgetDraftId: string,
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
        `${API_URL}/widget_drafts/${widgetDraftId}/mappings`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            widgetTemplateMappingId: widgetTemplateMappingId,
            index: index,
            storageId: storageId,
            tableName: tableName,
            columnName: columnName,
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
