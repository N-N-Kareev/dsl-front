export const updateComponentDraftRequest = async (
  componentDraftId: string,
  name: string,
  dataArg: string,
  selector: string,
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
        `${API_URL}/component_drafts/${componentDraftId}`,
        {
          method: "PATCH",
          headers,
          body: JSON.stringify({
            name: name,
            description: "string",
            selector: selector,
            handler: "string",
            cssClass: "string",
            data: dataArg,
            generators: [
              {
                eventType: "CLICK",
                action: "SERVER_EVENT",
                selector: selector,
              },
            ],
          }),
        },
      );

      const data = await response.json();
      console.log("component draft update", data);

      if (response.ok) {
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
