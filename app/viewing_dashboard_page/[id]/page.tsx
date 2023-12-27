'use client';

import { ViewingDashboardSubHeader } from '@/src/components/AllSubHeaders/ViewingDashboardSubHeader/ViewingDashboardSubHeader';
import { Header } from '@/src/components/Header/Header';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';
import { Chart } from '@/src/components/VieWingDashboardFull/Chart/Chart';
import { FileList } from '@/src/components/VieWingDashboardFull/FileList/FileList';
import { Statistics } from '@/src/components/VieWingDashboardFull/Statistics/Statistics';
import { Status } from '@/src/components/VieWingDashboardFull/Status/Status';
import { Timer } from '@/src/components/VieWingDashboardFull/Timer/Timer';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Grid, Stack } from '@mui/material';
import { useState } from 'react';

export default function ViewingDashboardPage(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);

  return (
    <WrapperBox>
      <SidebarProcedural
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper>
        <Header
          openSearch={false}
          setBarOpen={setBarOpen}
        />
        <ViewingDashboardSubHeader pageName='Dashboard' />
        <Stack
          direction={'row'}
          sx={{
            width: '100%',
            height: '70vh',
            overflowY: 'scroll',
            '&::-webkit-scrollbar': {
              display: 'none'
            },
            justifyContent: 'start',
            alignItems: 'start',
            padding: '0px 82px 82px 40px'
          }}
        >
          <Grid
            sx={{
              display: 'grid',
              gridTemplateRows: '1fr 1fr',
              width: '100%',
              height: '100%',
              gap: '40px'
            }}
          >
            <Grid
              sx={{
                display: 'grid',
                gridTemplateColumns: '1.25fr 1fr',
                width: '100%',
                height: '100%',
                gap: '37px'
              }}
            >
              <Statistics />
              <Chart />
            </Grid>
            <Grid
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                width: '85%',
                height: '100%',
                gap: '37px'
              }}
            >
              <Grid
                sx={{
                  grid: 'grid',
                  gridTemplateRows: '1fr 1fr',
                  width: '100%',
                  height: '47.5%',
                  gap: '20px'
                }}
              >
                <Timer />
                <Status />
              </Grid>
              <FileList />
            </Grid>
          </Grid>
        </Stack>
      </ContentWrapper>
    </WrapperBox>
  );
}
