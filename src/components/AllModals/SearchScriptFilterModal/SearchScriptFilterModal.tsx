import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { StyledBackdrop } from '@/public/style';
import { TypographyMontserrat600 } from '@/src/styles/muiEditorStyles';
import {
  BlueButton,
  IconButtonWithoutBackground,
  ModaLBox
} from '@/src/styles/muiStyledGlobal';
import { Box, Grid, Modal, Stack } from '@mui/material';

export const SearchScriptFilterModal = ({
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
      <ModaLBox sx={{ width: '500px' }}>
        <Stack
          direction={'column'}
          sx={{
            gap: '24px',
            justifyContent: 'start',
            width: '100%',
            height: '100%'
          }}
        >
          <Stack
            direction={'row'}
            sx={{ width: '100%', justifyContent: 'space-between' }}
          >
            <TypographyMontserrat600 sx={{ fontSize: '16px' }}>
              Filter
            </TypographyMontserrat600>
            <BlueButton
              disableTouchRipple={true}
              onClick={handleClose}
            >
              <CrossIcon />
            </BlueButton>
          </Stack>
          <Grid
            sx={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '24px' }}
          >
            <Grid
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '14px'
              }}
            >
              <Stack
                direction={'row'}
                sx={{
                  width: '100%',
                  height: '34px',
                  backgroundColor: '#10161C',
                  borderRadius: '4px',
                  padding: '0 12px',
                  boxSizing: 'border-box',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <TypographyMontserrat600 sx={{ fontSize: '12px' }}>
                  By content
                </TypographyMontserrat600>
                <IconButtonWithoutBackground disableTouchRipple={true}>
                  <ArrowUpIcon />
                </IconButtonWithoutBackground>
              </Stack>
              <Stack
                direction={'row'}
                sx={{
                  width: '100%',
                  height: '34px',
                  backgroundColor: '#10161C',
                  borderRadius: '4px',
                  padding: '0 12px',
                  boxSizing: 'border-box',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <TypographyMontserrat600 sx={{ fontSize: '12px' }}>
                  By name
                </TypographyMontserrat600>
                <IconButtonWithoutBackground disableTouchRipple={true}>
                  <ArrowUpIcon />
                </IconButtonWithoutBackground>
              </Stack>
            </Grid>
            <Grid
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '14px'
              }}
            >
              <Stack
                direction={'row'}
                sx={{
                  width: '100%',
                  height: '34px',
                  backgroundColor: '#10161C',
                  borderRadius: '4px',
                  padding: '0 12px',
                  boxSizing: 'border-box',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <TypographyMontserrat600 sx={{ fontSize: '12px' }}>
                  By logs
                </TypographyMontserrat600>
                <IconButtonWithoutBackground disableTouchRipple={true}>
                  <ArrowUpIcon />
                </IconButtonWithoutBackground>
              </Stack>
              <Box sx={{ width: '100%', height: '34px' }}></Box>
            </Grid>
          </Grid>
        </Stack>
      </ModaLBox>
    </Modal>
  );
};
