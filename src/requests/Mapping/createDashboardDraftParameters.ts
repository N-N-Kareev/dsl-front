export const createDashboardDraftParameters = async (
  dashboardDraftId: string,
  name: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/dashboard_draft/${dashboardDraftId}/parameters`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            name,
          }),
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
