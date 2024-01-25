'use client';

import { useEffect, useState } from 'react';
import './globals.css';
import { getToken } from '@/src/requests/getToken';
import { Provider } from 'react-redux';
import { store } from '@/src/store/store';
import { QueryClient, QueryClientProvider } from 'react-query';
import { MainLayout } from '@/src/components/MainLayout/MainLayout';
import { usePathname, useRouter } from 'next/navigation';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Loading } from '@/src/components/Loading/Loading';
import { getCompany } from '@/src/store/actions/getCompany';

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

  useEffect(() => {
    if (token === null) {
      window.location.href = loginUrl;
    }
  }, [token]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href);
    const code = urlParams.get('code');
    setCodeInUrl(code);
  }, []);

  useEffect(() => {
    const asyncGetToken = async () => {
      if (codeInUrl) {
        await getToken(codeInUrl);
        store.dispatch(getCompany(true));
      }
    };

    asyncGetToken();
    setToken(sessionStorage.getItem('accessToken'));
  }, [codeInUrl]);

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

  useEffect(() => {
    setIsLoading(false);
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
            {isLoading ? (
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
                    <MainLayout pathname={slicedPathname}>
                      {children}
                    </MainLayout>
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
