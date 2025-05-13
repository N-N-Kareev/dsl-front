export const getIOScriptRequest = async (scriptInstanceId: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/scripts/${scriptInstanceId}/block`,
        {
          method: "GET",
          headers,
        },
      );
      const data = await response.json();
      if (response.ok) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
