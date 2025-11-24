export const getScriptInstanceBlockDraftRequest = async (
  scriptId: string,
  instanceDraftId: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) return null;

  try {
    const response = await fetch(
      `${API_URL}/scripts/${scriptId}/instance_drafts/${instanceDraftId}/block`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      },
    );

    const data = await response.json();
    return response.ok ? data : null;
  } catch (e) {
    console.error("getScriptInstanceBlockDraftRequest error:", e);
    return null;
  }
};
