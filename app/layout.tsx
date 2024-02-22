'use client';

import './globals.css';
import { Provider } from 'react-redux';
import { store } from '@/src/store/store';
import { SessionProvider, getSession } from 'next-auth/react';
import { MainLayoutWithAuth } from '@/src/components/MainLayout/MainLayoutWithAuth';

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const session = getSession();
  return (
    <SessionProvider
      basePath={
        process.env.NODE_ENV === 'production' ? '/lowcode/api/auth' : undefined
      }
      refetchInterval={1600}
      refetchOnWindowFocus={true}
    >
      <html lang='en'>
        <head>
          <title>DSL</title>
          <meta
            name='viewport'
            content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
          />
        </head>
        <body>
          <Provider store={store}>
            <MainLayoutWithAuth>{children}</MainLayoutWithAuth>
          </Provider>
        </body>
      </html>
    </SessionProvider>
  );
}
