'use client';

import { FullScreenGreyIcon } from '@/public/icons/FullScreenGrey.icon';
import { DashboardSubHeader } from '@/src/components/AllSubHeaders/DashboardSubHeader/DashboardSubHeader';
import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { sanitizePath } from '@/src/helpers/basePrefix';
import {
  ContentWrapper,
  WhiteIconButton,
  WrapperBox
} from '@/src/styles/muiStyledGlobal';
import { Box, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ViewingDashboard(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const router = useRouter();

  return (
    <WrapperBox>
      <SideBar
        openBar={openBar}
        setOpenBar={setOpenBar}
      />
      <ContentWrapper sx={{ paddingBottom: '40px' }}>
        <Header
          openSearch={false}
          setOpenBar={setOpenBar}
        />
        <DashboardSubHeader />
        <Stack
          direction={'row'}
          sx={{
            width: '100%',
            height: '100%',
            backgroundColor: '#10161C80',
            padding: '26px',
            justifyContent: 'start',
            alignItems: 'end'
          }}
        >
          <WhiteIconButton
            disableTouchRipple={true}
            onClick={() => {
              router.push(sanitizePath('/viewing_dashboard_full/1'));
            }}
          >
            <FullScreenGreyIcon />
          </WhiteIconButton>
        </Stack>
      </ContentWrapper>
    </WrapperBox>
  );
}
