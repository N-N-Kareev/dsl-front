export const updateScriptDraft = async (
  name: string,
  content: string,
  draftId: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/script_drafts/${draftId}?publish=true`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            name,
            content
          })
        }
      );
      const data= await response.json()
       
      if (response.ok) {
        // console.log(response.json());
        
        alert('The script has been updated and published');
        return data
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
