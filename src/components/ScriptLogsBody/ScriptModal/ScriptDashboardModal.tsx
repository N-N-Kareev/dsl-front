import { CrossIcon } from '@/public/icons/Cross.icon';
import { MediumMUIButton, SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Box, Modal, Stack } from '@mui/material';
import { Timer } from '../../VieWingDashboardFull/Timer/Timer';
import { FileList } from '@/src/components/VieWingDashboardFull/FileList/FileList';
import { ChartPie } from '../../Statistics/Chart/ChartPie';
import { StatisticsChartLine } from '../../Statistics/StatisticChartLine';
import { StatisticStepper } from '../../Statistics/StatisticStepper';
import { StyledBackdrop } from '@/public/style';

interface ScriptWidgetModalProps {
  openModal: boolean;
  handleClose: () => void;
}

export const ScriptDashboardModal = (
  props: ScriptWidgetModalProps
): JSX.Element => {
  const { openModal, handleClose } = props;
  return (
    <Modal
      open={openModal}
      onClose={handleClose}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems={'center'}
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80vw',
          height: '90vh',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
          sx={{ width: '100%', pb: '24px' }}
        >
          <TypographyMontserrat500>Dashboard Name</TypographyMontserrat500>
          <Stack
            direction={'row'}
            gap={'14px'}
          >
            <MediumMUIButton sx={{ borderRadius: '6px', width: '180px' }}>
              <TypographyMontserrat500 fontSize={'16px'}>
                Open Dashboard
              </TypographyMontserrat500>
            </MediumMUIButton>
            <SimpleMUIButton
              isicon
              verysmall
              onClick={() => handleClose()}
            >
              <CrossIcon />
            </SimpleMUIButton>
          </Stack>
        </Stack>
        <Stack
          direction={'column'}
          sx={{
            height: '100%',
            width: '100%',
            '&::-webkit-scrollbar': {
              display: 'none'
            }
          }}
          gap={'20px'}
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
            <Box sx={{ width: '35%' }}>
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
                height: '50%'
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
      </Stack>
    </Modal>
  );
};
