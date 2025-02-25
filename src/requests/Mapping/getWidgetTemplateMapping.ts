import { getWidgetTemplateDraftId } from "./getWidgetTemplateDraftId";

export const getWidgetTemplateMapping = async (
  widgetTemplateId: string,
  setWidgetTemplateDraftId: React.Dispatch<React.SetStateAction<string>>,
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
      const widgetTemplateDraftId =
        await getWidgetTemplateDraftId(widgetTemplateId);

      if (widgetTemplateDraftId) {
        setWidgetTemplateDraftId(widgetTemplateDraftId);

        const response: Response = await fetch(
          `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}`,
          {
            method: "GET",
            headers,
          },
        );
        const data = await response.json();

        if (response.ok) {
          return data.mappings;
        }
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
