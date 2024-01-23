import { styled } from '@mui/material/styles';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepConnector, {
  stepConnectorClasses
} from '@mui/material/StepConnector';
import { DonutIcon } from '@/public/icons/Donut.icon';
import { ArrowPatchIcon } from '@/public/icons/ArrowPath.icon';
import { ChartLineIcon } from '@/public/icons/ChartLine.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { EditIcon } from '@/public/icons/Edit.icon';
import {
  TypographyMontserrat500,
  IconButtonWithoutBackground
} from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';

const QontoConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 7,
    left: 'calc(-50% + 8px)',
    right: 'calc(50% + 8px)'
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#FA000E80'
    }
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#784af4'
    }
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor:
      theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
    borderTopWidth: 3,
    borderRadius: 1
  }
}));

const steps = ['Черновик', 'Новый', 'Утверждено', 'Отказано', 'Архив'];

export const StatisticStepper = (): JSX.Element => {
  const activeStep = 1;
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        height: '100%',
        minHeight: '221px',
        gap: '4px',
        marginTop: '20px'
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
            width: '100%',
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
            borderLeft: '1px solid #FFFFFF26',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '10px 20px'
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
          backgroundColor: '#10161C80',
          borderRadius: '0 0 6px 6px'
        }}
      >
        <Stack
          direction={'row'}
          sx={{ margin: '30px 0 0 30px' }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px', fontWeight: '700' }}>
            Проект
          </TypographyMontserrat500>
        </Stack>
        <Stack
          justifyContent={'center'}
          height={'100%'}
          sx={{ pb: '30px' }}
        >
          <Stepper
            sx={{ mt: '24px' }}
            alternativeLabel
            activeStep={1}
            connector={<QontoConnector />}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel StepIconComponent={DonutIcon}>
                  <TypographyMontserrat500 sx={{ fontSize: '12px' }}>
                    {label}
                  </TypographyMontserrat500>
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Stack>
      </Stack>
    </Stack>
  );
};
