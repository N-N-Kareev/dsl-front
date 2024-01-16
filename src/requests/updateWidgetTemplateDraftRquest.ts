import { createWidgetTemplateDraft } from '../store/actions/createWidgetTemplateDraft';
import { createWidgetTemplateDraftRequest } from './createWidgetTemplateDrawtRequest';

export const updateWidgetTemplateDraftRequest = async (
  widgetTemplateDraftId: string,
  name: string,
  description: string,
  departmentId: string | null
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/widget_template_drafts/${widgetTemplateDraftId}?publish=true`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            name,
            description
          })
        }
      );

      const data = await response.json();

      if (response.status === 200 && departmentId) {
        // alert('widget draft updated');
        // return data;
        const draftData = await createWidgetTemplateDraftRequest(
          departmentId,
          data.sourceId
        );
        return draftData;
      } else {
        alert(data.message);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
