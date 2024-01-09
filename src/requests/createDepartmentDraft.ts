export const createDepartmentDraft = async (
  setOpenDepartmentModal: React.Dispatch<React.SetStateAction<boolean>>,
  setDepartmentDraftId: React.Dispatch<React.SetStateAction<string | null>>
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
      const response: Response = await fetch(`${API_URL}/department_drafts`, {
        method: 'POST',
        headers,
        body: JSON.stringify({})
      });

      const data = await response.json();

      if (response.status === 200) {
        setDepartmentDraftId(data.draftId);
        setOpenDepartmentModal(true);
      } else {
        alert(data.message);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
