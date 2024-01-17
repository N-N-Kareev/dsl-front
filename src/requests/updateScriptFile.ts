export const updateScriptFile = async (
  content: string,
  fileName: string,
  id: string,
  filePath: string,
  currentDraft?: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  // const draftId = sessionStorage.getItem('companyDraftId');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };
    const blob = new Blob([content], { type: 'text/javascript' });
    const formData = new FormData();
    formData.append('file', blob, fileName);
    try {
      const response: Response = await fetch(
        `${API_URL}/assets/SCRIPT/${id}/drafts/${
          currentDraft || id
        }/FILES?replace=false&path=${filePath}`,
        {
          method: 'POST',
          headers,
          body: formData
        }
      );

      const data = await response.json();
      console.log(data)
      if (response.status === 200) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
