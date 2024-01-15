'use client';

import { useEffect, useState } from 'react';
import './globals.css';
import { getToken } from '@/src/requests/getToken';
import { Provider } from 'react-redux';
import { store } from '@/src/store/store';
import { QueryClient, QueryClientProvider } from 'react-query';
import { MainLayout } from '@/src/components/MainLayout/MainLayout';
import { usePathname } from 'next/navigation';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { sanitizePath } from '@/src/helpers/basePrefix';

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [codeInUrl, setCodeInUrl] = useState<string | null>(null);

  const loginUrl = String(process.env.NEXT_PUBLIC_LOGIN_URL);

  useEffect(() => {
    const accessToken = sessionStorage.getItem('accessToken');
    if (!accessToken) {
      window.location.href = loginUrl;
    }
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href);
    const code = urlParams.get('code');
    setCodeInUrl(code);
  }, []);

  useEffect(() => {
    if (codeInUrl) {
      getToken(codeInUrl);
    }
  }, [codeInUrl]);

  const queryClient = new QueryClient();
  const pathname = usePathname();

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
        <QueryClientProvider client={queryClient}>
          <Provider store={store}>
            {[
              sanitizePath('/create_company'),
              sanitizePath('/404'),
              sanitizePath('/')
            ].includes(pathname) ||
            pathname.includes('viewing_dashboard_full') ? (
              <>{children}</>
            ) : (
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <MainLayout pathname={pathname}>{children}</MainLayout>
              </LocalizationProvider>
            )}
          </Provider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
