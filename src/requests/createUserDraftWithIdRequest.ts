export const createUserDraftWithIdRequest = async (
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const userId = sessionStorage.getItem('userId');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(`${API_URL}/user_drafts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          sourceId: userId
        })
      });

      const data = await response.json();

      if (response.status === 200) {
        setOpen(true);
        return data;
      } else {
        alert(data.message);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
