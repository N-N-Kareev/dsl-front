import { ArrowPatchIcon } from '@/public/icons/ArrowPath.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { EditIcon } from '@/public/icons/Edit.icon';
import { PieChartIcon } from '@/public/icons/PieChart.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';
import { PieChart } from '../../Charts/PieChart/PieChart';

export const Chart = (): JSX.Element => {
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '400px',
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
          <PieChartIcon />
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Диаграмма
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
            padding: '0 20px',
            boxSizing: 'content-box'
          }}
        >
          <IconButtonWithoutBackground>
            <CrossIcon />
          </IconButtonWithoutBackground>
        </Stack>
      </Stack>
      <PieChart />
    </Stack>
  );
};
