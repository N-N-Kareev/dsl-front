'use client';

import { ViewingDashboardSubHeader } from '@/src/components/AllSubHeaders/ViewingDashboardSubHeader/ViewingDashboardSubHeader';
import { Header } from '@/src/components/Header/Header';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';
import { ChartPie } from '@/src/components/Statistics/Chart/ChartPie';
import { StatisticsChartLine } from '@/src/components/Statistics/StatisticChartLine';
import { StatisticStepper } from '@/src/components/Statistics/StatisticStepper';
import { FileList } from '@/src/components/VieWingDashboardFull/FileList/FileList';
import { Timer } from '@/src/components/VieWingDashboardFull/Timer/Timer';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Box, Grid, Stack } from '@mui/material';
import { useState } from 'react';

export default function ViewingDashboardPage(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [fake, setFake] = useState<boolean>(true);
  return (
    <WrapperBox>
      <SidebarProcedural
        barOpen={openBar}
        setBarOpen={setOpenBar}
      />
      <ContentWrapper>
        <Header
          openSearch={false}
          setBarOpen={setOpenBar}
        />
        <ViewingDashboardSubHeader pageName='Dashboard' />

        <Stack
          direction={'column'}
          gap={'15px'}
          sx={{
            width: '90%',
            height: '100%',
            overflowY: 'scroll',
            '&::-webkit-scrollbar': {
              display: 'none'
            },

            padding: '0px 82px 82px 40px'
          }}
        >
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            sx={{
              width: '100%',
              height: '50%'
            }}
          >
            <Box sx={{ width: '62%' }}>
              <StatisticsChartLine />
            </Box>
            <Box sx={{ width: '37%' }}>
              <ChartPie small />
            </Box>
          </Stack>

          <Stack
            direction={'row'}
            sx={{
              width: '100%',
              height: '40%',
              gap: '37px'
            }}
          >
            <Stack
              sx={{
                width: '50%',
                height: '100%'
              }}
            >
              <Timer />
              <StatisticStepper />
            </Stack>
            <Stack
              sx={{
                width: '50%',
                height: '100%'
              }}
            >
              <FileList />
            </Stack>
          </Stack>
        </Stack>
      </ContentWrapper>
    </WrapperBox>
  );
}
