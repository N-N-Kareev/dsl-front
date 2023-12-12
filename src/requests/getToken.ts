export const getToken = async (codeInUrl: string | null) => {
  try {
    if (codeInUrl) {
      const response = await fetch(
        'https://app.wizquant.com/auth/realms/wizquant/protocol/openid-connect/token',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
          },
          body: new URLSearchParams({
            code: codeInUrl,
            grant_type: 'authorization_code',
            client_id: 'wz-web-dev',
            redirect_uri: 'http://localhost:8080/'
          })
        }
      );
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('accessToken', data.access_token);
        window.location.href = 'http://localhost:8080';
      } else {
        console.error('Failed to fetch data');
      }
    }
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};
