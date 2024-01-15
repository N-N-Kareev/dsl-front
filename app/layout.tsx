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
import { Loading } from '@/src/components/Loading/Loading';

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [codeInUrl, setCodeInUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true); // New state for loading indicator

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

  const [slicedPathname, setSlicedPathname] = useState<string>('');

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      setSlicedPathname(pathname);
    }

    if (process.env.NODE_ENV === 'production') {
      setSlicedPathname(pathname.replace('/lowcode', ''));
    }
  }, [pathname]);

  // New useEffect to handle loading state
  useEffect(() => {
    setIsLoading(false); // Set loading to false once pathname is determined
  }, [slicedPathname]);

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
            {isLoading ? ( // Display loader while loading
              <Loading />
            ) : (
              <>
                {[
                  '/create_company',
                  '/404',
                  '/',
                  'viewing_dashboard_full'
                ].includes(slicedPathname) || !slicedPathname ? (
                  <>{children}</>
                ) : (
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <MainLayout pathname={pathname}>{children}</MainLayout>
                  </LocalizationProvider>
                )}
              </>
            )}
          </Provider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
