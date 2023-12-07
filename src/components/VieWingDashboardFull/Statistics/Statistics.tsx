import { ArrowPatchIcon } from '@/public/icons/ArrowPath.icon';
import { ChartIcon } from '@/public/icons/Chart.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { EditIcon } from '@/public/icons/Edit.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Box, Stack } from '@mui/material';
import { LineChart } from '../../Charts/LineChart/LineChart';

export const Statistics = (): JSX.Element => {
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        height: '100%',
        gap: '4px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          backgroundColor: '#10161C',
          borderRadius: '6px 6px 0 0'
        }}
      >
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'start',
            alignItems: 'center',
            width: '100%',
            height: '64px',
            gap: '12px',
            marginLeft: '30px'
          }}
        >
          <ChartIcon />
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Статистика
          </TypographyMontserrat500>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '84px',
            height: '64px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 20px'
          }}
        >
          <IconButtonWithoutBackground>
            <EditIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '84px',
            height: '64px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 20px'
          }}
        >
          <IconButtonWithoutBackground>
            <ArrowPatchIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '84px',
            height: '64px',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 20px'
          }}
        >
          <IconButtonWithoutBackground>
            <CrossIcon />
          </IconButtonWithoutBackground>
        </Stack>
      </Stack>
      <LineChart />
    </Stack>
  );
};
