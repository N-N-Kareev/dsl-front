'use client';

import { Header } from '@/src/components/Header/Header';

import { WrapperBox, ContentWrapper } from '@/src/styles/muiStyledGlobal';
import { ReactNode, useEffect, useState } from 'react';
import { store } from '@/src/store/store';
import { getCompany } from '@/src/store/actions/getCompany';
import { Company } from '@/src/store/counter/companySlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { getUser } from '@/src/store/actions/getUser';
import { User } from '@/src/store/counter/userSlice';
import { useQuery } from 'react-query';
import { getUserRequest } from '@/src/requests/getUserRequest';
import { getCompanyRequest } from '@/src/requests/getCompanyRequest';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';
import { useRouter } from 'next/router';
import { Stack } from '@mui/material';

interface MainLayoutProps {
  children: ReactNode;
  pathname: string;
}

export const MainLayout = ({ children, pathname }: MainLayoutProps) => {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  let path;

  const openSearchPath = [
    '/my_profile',
    '/employee',
    '/activities',
    '/script_editor',
    '/script_editor/logs',
    '/scripts_library',
    '/my_profile/activities'
  ];
  const useDepartmentMenuPath = [
    '/my_profile',
    '/employee',
    '/general',
    '/scripts',
    '/widgets',
    '/dashboards',
    '/storage_list'
  ];
  const addDepartmentButtonPath = ['/general', '/dashboards'];
  return (
    <WrapperBox>
      <SidebarProcedural
        pathname={pathname}
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper>
        <Header
          openSearch={openSearchPath.includes(pathname)}
          setBarOpen={setBarOpen}
          useDepartmentMenu={useDepartmentMenuPath.includes(pathname)}
          addDepartmentButton={addDepartmentButtonPath.includes(pathname)}
        />
        <Stack
          flexDirection={'column'}
          sx={{ height: 'calc(100vh - 81px)' }}
        >
          {children}
        </Stack>
      </ContentWrapper>
    </WrapperBox>
  );
};
