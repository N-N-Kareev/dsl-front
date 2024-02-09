import { store } from '@/src/store/store';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { usePathname } from 'next/navigation';
import { useState, useEffect, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Provider } from 'react-redux';
import { Loading } from '../Loading/Loading';
import { MainLayout } from './MainLayout';
import { signIn, useSession } from 'next-auth/react';

interface MainLayoutWithAuthProps {
  children: ReactNode;
}
export const MainLayoutWithAuth = ({ children }: MainLayoutWithAuthProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [slicedPathname, setSlicedPathname] = useState<string>('');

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
  const { data: session, status } = useSession();

  useEffect(() => {
    if (session) {
      sessionStorage.setItem('accessToken', session.access_token);
    }
  }, [session, status]);

  console.log(session);
  useEffect(() => {
    if (!session?.access_token) {
      const asyncAuth = async () => {
        await signIn('keycloak');
      };

      asyncAuth();
    }
  }, []);
  return (
    <Provider store={store}>
      {isLoading ? (
        <Loading />
      ) : (
        <>
          {['/create_company', '/404', '/', 'viewing_dashboard_full'].includes(
            slicedPathname
          ) || !slicedPathname ? (
            <>{children}</>
          ) : (
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <MainLayout pathname={slicedPathname}>{children}</MainLayout>
            </LocalizationProvider>
          )}
        </>
      )}
    </Provider>
  );
};
