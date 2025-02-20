export const fetchApiKey = async () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage?.getItem("accessToken");

  if (!accessToken) {
    console.error("No access token found");
    return null;
  }

  try {
    const response = await fetch(`${API_URL}/api_keys/my`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch API key, status: ${response.status}`);
    }

    const data = await response.json();
    return data.apiKey;
  } catch (error) {
    console.error("Error fetching API key:", error);
    return null;
  }
};
