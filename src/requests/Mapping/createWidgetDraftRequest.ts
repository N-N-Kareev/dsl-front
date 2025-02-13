export const createWidgetDraftRequest = async (
  dashboardDraftId: string | undefined,
  widgetTemplateId: string,
  name: string,
  x: number,
  y: number,
  width: number,
  height: number,
  cssClass: string,
  data: string,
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
        `${API_URL}/dashboard_drafts/${dashboardDraftId}/widgets`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            widgetTemplateId,
            name,
            x,
            y,
            width,
            height,
            cssClass,
            data,
          }),
        },
      );

      const body = await response.json();

      if (response.ok) {
        return body;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
