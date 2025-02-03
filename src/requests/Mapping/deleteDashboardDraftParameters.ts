export const deleteDashboardDraftParameters = async (
  parameterDraftId: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/dashboard_parameter_drafts/${parameterDraftId}`,
        {
          method: "DELETE",
          headers,
        },
      );
      const data = await response.json();

      if (response.ok) {
        return data;
      } else {
        return null;
      }
    } catch (e) {
      console.log(e);
      return null;
    }
  }
};
