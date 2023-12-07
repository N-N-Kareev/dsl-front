'use client';

import { FullScreenGreyIcon } from '@/public/icons/FullScreenGrey.icon';
import { Chart } from '@/src/components/VieWingDashboardFull/Chart/Chart';
import { FileList } from '@/src/components/VieWingDashboardFull/FileList/FileList';
import { Statistics } from '@/src/components/VieWingDashboardFull/Statistics/Statistics';
import { Status } from '@/src/components/VieWingDashboardFull/Status/Status';
import { Timer } from '@/src/components/VieWingDashboardFull/Timer/Timer';
import { WhiteIconButton } from '@/src/styles/muiStyledGlobal';

import { Box, Grid, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function FullViewindDashboard(): JSX.Element {
  const router = useRouter();

  return (
    <Stack
      direction={'row'}
      sx={{
        height: '100%',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <WhiteIconButton
        sx={{
          position: 'fixed',
          top: '930px',
          left: '50px'
        }}
        disableTouchRipple={true}
        onClick={() => {
          router.push('/viewing_dashboard/1');
        }}
      >
        <FullScreenGreyIcon />
      </WhiteIconButton>
      <Box
        sx={{
          width: 'calc(100% - 80px)',
          height: 'calc(100% - 80px)',
          backgroundColor: '#10161C80',
          borderRadius: '40px',
          boxSizing: 'border-box',
          padding: '40px 40px 10px 40px'
        }}
      >
        <Grid
          sx={{
            display: 'grid',
            gridTemplateRows: '1fr 1fr',
            width: '100%',
            height: '100%',
            gap: '20px'
          }}
        >
          <Grid
            sx={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr',
              width: '85%',
              height: '100%',
              gap: '24px'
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
              gap: '64px'
            }}
          >
            <Grid
              sx={{
                grid: 'grid',
                gridTemplateRows: '1fr 1fr',
                width: '100%',
                height: '100%',
                gap: '10px'
              }}
            >
              <Timer />
              <Status />
            </Grid>
            <FileList />
          </Grid>
        </Grid>
      </Box>
    </Stack>
  );
}
