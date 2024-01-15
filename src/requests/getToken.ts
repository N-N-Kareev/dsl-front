export const getToken = async (codeInUrl: string | null) => {
  const wizquantUrl = String(process.env.NEXT_PUBLIC_WIZQUANT_URL);
  const clientId = String(process.env.NEXT_PUBLIC_CLIENT_ID);
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);
  try {
    if (codeInUrl) {
      const response = await fetch(wizquantUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
        },
        body: new URLSearchParams({
          code: codeInUrl,
          grant_type: 'authorization_code',
          client_id: clientId,
          redirect_uri: redirectUrl
        })
      });
      if (response.ok) {
        const data = await response.json();
        sessionStorage.setItem('accessToken', data.access_token);
        // window.location.href = redirectUrl;
      } else {
        console.error('Failed to fetch data');
      }
    }
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};
