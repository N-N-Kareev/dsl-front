export const createRoleRequest = async (name: string, departmentId: string) => {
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
      const response: Response = await fetch(`${API_URL}/roles`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: name,
          departmentAccess: true,
          dashboardAccess: true,
          departmentDataAccess: [
            {
              id: departmentId,
              access: 'READ'
            }
          ]
        })
      });

      const data = await response.json();

      if (response.status === 200) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
