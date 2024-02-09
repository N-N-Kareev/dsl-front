'use client';

import { useEffect, useState } from 'react';
import './globals.css';
import { getToken } from '@/src/requests/getToken';
import { Provider } from 'react-redux';
import { store } from '@/src/store/store';
import { QueryClient, QueryClientProvider } from 'react-query';
import { MainLayout } from '@/src/components/MainLayout/MainLayout';
import { usePathname } from 'next/navigation';

import { SessionProvider } from 'next-auth/react';
import { MainLayoutWithAuth } from '@/src/components/MainLayout/MainLayoutWithAuth';

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [codeInUrl, setCodeInUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState<string | null | undefined>();
  const [slicedPathname, setSlicedPathname] = useState<string>('');

  const loginUrl = String(process.env.NEXT_PUBLIC_LOGIN_URL);

  // useEffect(() => {
  //   if (token === null) {
  //     window.location.href = loginUrl;
  //   }
  // }, [token]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href);
    const code = urlParams.get('code');
    setCodeInUrl(code);
  }, []);

  const queryClient = new QueryClient();
  const pathname = usePathname();

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      setSlicedPathname(pathname);
    }

    if (process.env.NODE_ENV === 'production') {
      setSlicedPathname(pathname.replace('/lowcode', ''));
    }
  }, [pathname]);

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
        {' '}
        <SessionProvider>
          <MainLayoutWithAuth>{children}</MainLayoutWithAuth>
        </SessionProvider>
      </body>
    </html>
  );
}
