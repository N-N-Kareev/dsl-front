export const getCurrentScript = async ( id: string) => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const accessToken = sessionStorage.getItem('accessToken');
  
    if (!accessToken) {
      window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
      return null;
    } else {
      const headers = {
        Authorization: `Bearer ${accessToken}`,
      };
      
      try {
        const response: Response = await fetch(
          `${API_URL}/assets/${id}`,
          {
            method: 'GET',
            headers,
          }
        );
        const data = await response.text();
        console.log(data)

        return data
      } catch (e) {
        return console.log(e);
      }
    }
  };
  