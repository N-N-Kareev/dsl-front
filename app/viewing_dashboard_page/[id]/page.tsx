'use client';

import { ViewingDashboardSubHeader } from '@/src/components/AllSubHeaders/ViewingDashboardSubHeader/ViewingDashboardSubHeader';
import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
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
      <SideBar
        openBar={openBar}
        setOpenBar={setFake}
      />
      <ContentWrapper>
        <Header
          openSearch={false}
          setOpenBar={setOpenBar}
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
