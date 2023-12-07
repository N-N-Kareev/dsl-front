import { ArrowPatchIcon } from '@/public/icons/ArrowPath.icon';
import { ChartLineIcon } from '@/public/icons/ChartLine.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { EditIcon } from '@/public/icons/Edit.icon';
import { TimerIcon } from '@/public/icons/Timer.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Box, Stack } from '@mui/material';
import { steps } from './constants';

export const Status = (): JSX.Element => {
  const activeStep = 1;
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        height: '47.5%',
        gap: '4px',
        marginTop: '20px'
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
          <ChartLineIcon />
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Статус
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
      <Stack
        direction={'column'}
        sx={{
          width: '100%',
          height: '100%',
          backgroundColor: '#10161C',
          borderRadius: '0 0 6px 6px'
        }}
      >
        <Stack
          direction={'row'}
          sx={{ margin: '30px 0 10px 30px' }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px', fontWeight: '700' }}>
            Проект
          </TypographyMontserrat500>
        </Stack>
        <Stack
          direction={'column'}
          sx={{ margin: '0 26px', gap: '15px' }}
        >
          <Stack
            direction={'row'}
            sx={{ justifyContent: 'space-between', padding: '0 20px' }}
          >
            {steps.map((item, index) => (
              <Stack
                direction={'row'}
                key={index}
                sx={{
                  alignItems: 'center'
                }}
              >
                <Box
                  sx={{
                    width: '16px',
                    height: '16px',
                    backgroundColor: '#10161C80',
                    borderRadius: '16px',
                    boxSizing: 'border-box',
                    border: '5px solid #2A2B6B'
                  }}
                />
                {++index !== steps.length && (
                  <Box
                    sx={{
                      width: '120px',
                      height: '4px',
                      backgroundColor:
                        index === activeStep ? '#FA000E80' : '#FFFFFF26'
                    }}
                  />
                )}
              </Stack>
            ))}
          </Stack>
          <Stack
            direction={'row'}
            sx={{ justifyContent: 'center', margin: '0 -40px' }}
          >
            {steps.map((item, index) => (
              <Stack
                direction={'row'}
                key={index}
                sx={{ width: '100%', justifyContent: 'center' }}
              >
                <TypographyMontserrat500 sx={{ fontSize: '12px' }}>
                  {item}
                </TypographyMontserrat500>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};
