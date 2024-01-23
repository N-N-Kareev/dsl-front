import { ArrowPatchIcon } from '@/public/icons/ArrowPath.icon';
import { ChartIcon } from '@/public/icons/Chart.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { EditIcon } from '@/public/icons/Edit.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';
import { ChartLine } from './Chart/ChartLine';

export const StatisticsChartLine = (): JSX.Element => {
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        minHeight: '464px',
        gap: '4px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          backgroundColor: '#10161C80',
          borderRadius: '6px 6px 0 0'
        }}
      >
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'start',
            alignItems: 'center',
            width: '76%',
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
            width: '8%',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <IconButtonWithoutBackground>
            <EditIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '8%',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <IconButtonWithoutBackground>
            <ArrowPatchIcon />
          </IconButtonWithoutBackground>
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            width: '8%',
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <IconButtonWithoutBackground>
            <CrossIcon />
          </IconButtonWithoutBackground>
        </Stack>
      </Stack>

      <ChartLine />
    </Stack>
  );
};
