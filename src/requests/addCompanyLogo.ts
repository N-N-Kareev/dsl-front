export const addCompanyLogo = async (file: File) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const draftId = sessionStorage.getItem('companyDraftId');

  if (!accessToken) {
    window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`
    };

    const formData = new FormData();
    formData.append('file', file);

    console.log(formData);

    try {
      const response: Response = await fetch(
        `${API_URL}/assets/COMPANY/${draftId}/drafts/${draftId}/LOGOS?replace=true`,
        {
          method: 'POST',
          headers,
          body: formData
        }
      );

      const data = await response.json();

      if (response.status === 200) {
        alert('Logo added successfully');
      } else {
        console.log(data);

        alert('No logo added');
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
