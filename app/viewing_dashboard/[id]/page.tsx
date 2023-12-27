'use client';

import { FullScreenGreyIcon } from '@/public/icons/FullScreenGrey.icon';
import { DashboardSubHeader } from '@/src/components/AllSubHeaders/DashboardSubHeader/DashboardSubHeader';
import { Header } from '@/src/components/Header/Header';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';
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
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const router = useRouter();

  return (
    <WrapperBox>
      <SidebarProcedural
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper sx={{ paddingBottom: '40px' }}>
        <Header
          openSearch={false}
          setBarOpen={setBarOpen}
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
