'use client';
import { store } from '@/src/store/store';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { usePathname } from 'next/navigation';
import { useState, useEffect, ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Loading } from '../Loading/Loading';
import { MainLayout } from './MainLayout';
import { signIn, useSession } from 'next-auth/react';
import { getUser } from '@/src/store/actions/getUser';
import { getCompany } from '@/src/store/actions/getCompany';
import { getDepartments } from '@/src/store/actions/getDepartments';
import { State } from '@/src/store/initialState';
import { getUserRole } from '@/src/store/actions/getUserRole';

interface MainLayoutWithAuthProps {
  children: ReactNode;
}
export async function keycloakSessionLogOut() {
  try {
    await fetch(`/api/auth/logout`, { method: 'GET' });
  } catch (err) {
    console.error(err);
  }
}
export const MainLayoutWithAuth = ({ children }: MainLayoutWithAuthProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [slicedPathname, setSlicedPathname] = useState<string>('');
  const user = useSelector((state: State) => state.user);
  const company = useSelector((state: State) => state.company);
  const pathname = usePathname();

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      setSlicedPathname(pathname);
    }

    if (process.env.NODE_ENV === 'production') {
      setSlicedPathname(pathname.replace('/lowcode', ''));
    }
  }, [pathname]);

  // useEffect(() => {
  //   setIsLoading(false);
  // }, [slicedPathname]);
  const { data: session, status, update } = useSession();
  useEffect(() => {
    if (
      status === 'unauthenticated' ||
      session?.user?.error === 'RefreshAccessTokenError'
    ) {
      signIn('keycloak');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  useEffect(() => {
    if (user?.roleId) {
      store.dispatch(getUserRole(user.roleId));
    }
  }, [user]);

  useEffect(() => {
    if (status === 'authenticated' && session) {
      sessionStorage.setItem('accessToken', session?.user.access_token);
      setIsLoading(false);

      store.dispatch(getUser());
      store.dispatch(getCompany(false));
      if (company.id) {
        store.dispatch(getDepartments());
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.expires, status]);

  if (status === 'loading' || isLoading) {
    return <Loading />;
  }

  return (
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
  );
};
