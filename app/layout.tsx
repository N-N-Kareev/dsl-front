'use client';

import './globals.css';
import { Provider } from 'react-redux';
import { store } from '@/src/store/store';
import { SessionProvider } from 'next-auth/react';
import { MainLayoutWithAuth } from '@/src/components/MainLayout/MainLayoutWithAuth';

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <head>
        <title>DSL</title>
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
        />
      </head>
      <body>
        <SessionProvider
          refetchInterval={80000}
          refetchOnWindowFocus={true}
        >
          <Provider store={store}>
            <MainLayoutWithAuth>{children}</MainLayoutWithAuth>
          </Provider>
        </SessionProvider>
      </body>
    </html>
  );
}
