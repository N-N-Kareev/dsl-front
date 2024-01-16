export const uploadWidgetTemplateFileRequest = async (
  content: string,
  widgetTemplateDraftId: string,
  fileType: string,
  fileName: string,
  path: string,
  widgetTemplateId?: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  const formData = new FormData();
  formData.append('text', content);

  const blob = new Blob([content], { type: fileType });
  formData.append('file', blob, fileName);

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(
        widgetTemplateId
          ? `${API_URL}/assets/WIDGET_TEMPLATE/${widgetTemplateId}/drafts/${widgetTemplateDraftId}/FILES/swagger_upload?replace=false&path=${path}`
          : `${API_URL}/assets/WIDGET_TEMPLATE/${widgetTemplateDraftId}/drafts/${widgetTemplateDraftId}/FILES/swagger_upload?replace=false&path=${path}`,
        { method: 'POST', headers, body: formData }
      );

      const data = await response.json();

      if (response.status === 200) {
        console.log('file uploaded::', data);
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
