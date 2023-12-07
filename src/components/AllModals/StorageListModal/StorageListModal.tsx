import { ArrowRightIcon } from '@/public/icons/ArrowRight.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { FlowChartIcon } from '@/public/icons/FlowChart.icon';
import { TableIcon } from '@/public/icons/Table.icon';
import { StyledBackdrop } from '@/public/style';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiEditorStyles';
import {
  BlueButton,
  IconButtonWithoutBackground,
  ModaLBox
} from '@/src/styles/muiStyledGlobal';
import { Modal, Stack } from '@mui/material';

export const StorageListModal = ({
  open,
  handleClose
}: {
  open: boolean;
  handleClose: () => void;
}): JSX.Element => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      BackdropComponent={StyledBackdrop}
    >
      <ModaLBox sx={{ width: '598px' }}>
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%'
          }}
        >
          <TypographyMontserrat600
            sx={{
              fontSize: '16px'
            }}
          >
            Choose storage structure
          </TypographyMontserrat600>
          <BlueButton
            disableTouchRipple={true}
            onClick={handleClose}
          >
            <CrossIcon />
          </BlueButton>
        </Stack>
        <Stack
          direction={'column'}
          sx={{ width: '100%', height: '100%', gap: '14px', marginTop: '26px' }}
        >
          <Stack
            direction={'row'}
            sx={{
              width: '100%',
              height: '120px',
              borderRadius: '12px',
              border: '2px solid #4170FF',
              backgroundColor: '#4170FF4D',
              padding: '0 35px',
              boxSizing: 'border-box',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Stack
              direction={'row'}
              sx={{
                width: '100%',
                height: '100%',
                gap: '18px',
                alignItems: 'center'
              }}
            >
              <Stack
                direction={'row'}
                sx={{
                  width: '50px',
                  height: '50px',
                  backgroundColor: '#10161C80',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '50px'
                }}
              >
                <TableIcon />
              </Stack>
              <Stack
                direction={'column'}
                sx={{ gap: '4px' }}
              >
                <TypographyMontserrat600 sx={{ fontSize: '16px' }}>
                  Table
                </TypographyMontserrat600>
                <TypographyMontserrat500 sx={{ fontSize: '12px' }}>
                  Rorem ipsum dolor sit amet, consectetur adipiscing elit.
                </TypographyMontserrat500>
              </Stack>
            </Stack>
            <IconButtonWithoutBackground disableTouchRipple={true}>
              <ArrowRightIcon />
            </IconButtonWithoutBackground>
          </Stack>
          <Stack
            direction={'row'}
            sx={{
              width: '100%',
              height: '120px',
              borderRadius: '12px',
              backgroundColor: '#10161C',
              padding: '0 35px',
              boxSizing: 'border-box',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Stack
              direction={'row'}
              sx={{
                width: '100%',
                height: '100%',
                gap: '18px',
                alignItems: 'center'
              }}
            >
              <Stack
                direction={'row'}
                sx={{
                  width: '50px',
                  height: '50px',
                  backgroundColor: '#4170FF',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '50px'
                }}
              >
                <FlowChartIcon />
              </Stack>
              <Stack
                direction={'column'}
                sx={{ gap: '4px' }}
              >
                <TypographyMontserrat600 sx={{ fontSize: '16px' }}>
                  Table
                </TypographyMontserrat600>
                <TypographyMontserrat500 sx={{ fontSize: '12px' }}>
                  Rorem ipsum dolor sit amet, consectetur adipiscing elit.
                </TypographyMontserrat500>
              </Stack>
            </Stack>
            <IconButtonWithoutBackground disableTouchRipple={true}>
              <ArrowRightIcon />
            </IconButtonWithoutBackground>
          </Stack>
        </Stack>
      </ModaLBox>
    </Modal>
  );
};
