export const getScriptFiles = async ( sourceId: string,draftId?:string ) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const accessToken = sessionStorage.getItem('accessToken');
    if (!accessToken) {
      window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
      return null;
    } else {
      const headers = {
        Authorization: `Bearer ${accessToken}`,
      };
      // console.log(id,draftId)
      try {
        const response: Response = await fetch(
          `${API_URL}/assets/SCRIPT/${draftId || sourceId}/drafts/${sourceId}/FILES`,
          {
            method: 'GET',
            headers,
          }
        );
        const data = await response.json();
        console.log(data)
        return data
      } catch (e) {
        return console.log(e);
      }
    }
  };
  