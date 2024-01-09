export const createDepartmentRequest = async (
  name: string,
  departmnetDraftId: string | null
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

    const headersDepartment = {
      Authorization: `Bearer ${accessToken}`
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/department_drafts/${departmnetDraftId}?publish=true`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            name
          })
        }
      );

      const data = await response.json();

      console.log(data);

      if (response.status === 200) {
        // return data;
        const responseDepartment: Response = await fetch(
          `${API_URL}/departments/${data.sourceId}`,
          {
            method: 'GET',
            headers: headersDepartment
          }
        );

        const dataDepartment = await responseDepartment.json();
        if (responseDepartment.status === 200) {
          return dataDepartment;
        }
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
