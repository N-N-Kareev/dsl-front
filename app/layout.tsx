'use client';

import { useEffect, useState } from 'react';
import './globals.css';
import { getToken } from '@/src/requests/getToken';
import { Provider } from 'react-redux';
import { store } from '@/src/store/store';

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [codeInUrl, setCodeInUrl] = useState<string | null>(null);

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    if (!accessToken) {
      window.location.href =
        'https://app.wizquant.com/auth/realms/wizquant/protocol/openid-connect/auth?client_id=wz-web-dev&redirect_uri=http%3A%2F%2Flocalhost%3A8080%2F&response_mode=fragment&response_type=code&scope=openid';
    }
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href);
    const code = urlParams.get('code');
    setCodeInUrl(code);
  }, []);

  useEffect(() => {
    getToken(codeInUrl);
  }, [codeInUrl]);

  return (
    <html lang='en'>
      <head>
        <link
          rel='stylesheet'
          href='https://fonts.googleapis.com/css2?family=Montserrat'
        />
        <title>DSL</title>
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
        />
      </head>
      <body>
        <Provider store={store}>{children}</Provider>
      </body>
    </html>
  );
}
