export const patchUserRoleRequest = async ({
  userId,
  roleId,
  setEditMode
}: {
  userId: string;
  roleId: string;
  setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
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
      const response: Response = await fetch(`${API_URL}/users/${userId}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ roleId })
      });

      const data = await response.json();

      if (response.status === 200) {
        setEditMode(false);
        return data;
      } else {
        alert(data.message);
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
