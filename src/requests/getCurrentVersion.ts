export const getCurrentVerion = async ( id: string,version?:string ) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const accessToken = sessionStorage.getItem('accessToken');
    if (!accessToken) {
      //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
      return null;
    } else {
      const headers = {
        Authorization: `Bearer ${accessToken}`,
      };
      try {
        const response: Response = await fetch(
          `${API_URL}/assets/SCRIPT/${id}/versions/${version}/FILES`,
          {
            method: 'GET',
            headers,
          }
        );
        const data = await response.json();
        return data
      } catch (e) {
        return console.log(e);
      }
    }
  };
  