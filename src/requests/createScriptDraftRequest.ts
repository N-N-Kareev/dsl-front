export const createScriptDraftRequest = async (departmentId: string) => {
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
      const response: Response = await fetch(`${API_URL}/script_drafts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          departmentId
        })
      });

      const data = await response.json();
      console.log(data)
      if (response.status === 200) {
        alert('Draft script created');
        return data;
      } else {
        alert(data.message);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
