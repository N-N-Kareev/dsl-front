export const getCodeFromWidgetTemplateFile = async (
  fileId: string,
  setCodeInFile: React.Dispatch<React.SetStateAction<string>>
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(`${API_URL}/assets/${fileId}`, {
        method: 'GET',
        headers
      });

      const data = await response.text();

      if (response.status === 200) {
        setCodeInFile(data);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
