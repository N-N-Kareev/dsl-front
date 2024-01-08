export const createCompanyDraft = async (
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>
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
      const response: Response = await fetch(`${API_URL}/company_drafts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({})
      });

      const data = await response.json();

      if (response.status === 200) {
        sessionStorage.setItem('companyDraftId', data.draftId);
        setOpenModal(true);
      } else {
        alert(data.message);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
