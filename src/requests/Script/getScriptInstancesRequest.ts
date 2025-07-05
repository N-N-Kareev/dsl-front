export const getScriptInstancesRequest = async (scriptId: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/scripts/${scriptId}/instances`,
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
