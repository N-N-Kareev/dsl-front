import { store } from '@/src/store/store';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { usePathname } from 'next/navigation';
import { useState, useEffect, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Provider, useSelector } from 'react-redux';
import { Loading } from '../Loading/Loading';
import { MainLayout } from './MainLayout';
import { signIn, useSession } from 'next-auth/react';
import { Button } from '@mui/material';
import { getUser } from '@/src/store/actions/getUser';
import { getCompany } from '@/src/store/actions/getCompany';
import { getDepartments } from '@/src/store/actions/getDepartments';
import { getRoleFull } from '@/src/store/actions/setRoleName';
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

  useEffect(() => {
    setIsLoading(false);
  }, [slicedPathname]);
  const { data: session, status } = useSession();
  useEffect(() => {
    if (session === null) {
      signIn('keycloak');
    }
  }, [session, status]);
  console.log(session, status);
  useEffect(() => {
    if (user.roleId) {
      // store.dispatch(getRoleFull(user.roleId));
      store.dispatch(getUserRole(user.roleId));
    }
  }, [user]);
  console.log(company);
  useEffect(() => {
    if (status === 'authenticated' && session) {
      sessionStorage.setItem('accessToken', session?.user.access_token);
      store.dispatch(getUser());
      store.dispatch(getCompany(false));
      if (company.id) {
        store.dispatch(getDepartments());
      }
    }
  }, [session?.expires, status]);
  if (status === 'loading') {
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
