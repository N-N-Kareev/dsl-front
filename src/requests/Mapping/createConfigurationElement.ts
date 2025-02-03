export const createConfigurationElement = async (
  type: string,
  name: string,
  metadata: object,
  x: number,
  y: number,
  width: number,
  height: number,
  value: {
    value: string;
  },
  widgetTemplateDraftId: string,
  confSectionTabDraftId: string,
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
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}/conf/sections/tabs/${confSectionTabDraftId}/elements`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            type: type,
            name: name,
            metadata: metadata,
            x: x,
            y: y,
            width: width,
            height: height,
            value: value,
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
