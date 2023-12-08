import { StyledBackdrop } from '@/public/style';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  BigBlueButton,
  BigGreyButton,
  ModaLBox
} from '@/src/styles/muiStyledGlobal';
import { Modal, Stack } from '@mui/material';

export const CreateRoleModal = ({
  open,
  handleClose
}: {
  open: boolean;
  handleClose: () => void;
}) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      BackdropComponent={StyledBackdrop}
    >
      <ModaLBox sx={{ width: '500px' }}>
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'start',
            alignItems: 'center',
            width: '100%'
          }}
        >
          <TypographyMontserrat600
            sx={{
              fontSize: '16px'
            }}
          >
            Create a new role
          </TypographyMontserrat600>
        </Stack>
        <Stack
          flexDirection={'column'}
          sx={{
            width: '100%',
            borderRadius: '6px',
            gap: '6px',
            margin: '42px 0 40px 0'
          }}
        >
          <TypographyMontserrat500 fontSize={'14px'}>
            Widget name
          </TypographyMontserrat500>
          <TextFieldConfCustom
            placeholder='Enter widget name'
            InputLabelProps={{ shrink: false, style: { height: '34px' } }}
            variant='outlined'
            inputProps={{ style: { height: '34px', padding: '0 14px' } }}
          />
        </Stack>
        <Stack
          direction={'row'}
          sx={{
            justifyContent: 'end',
            width: '100%',
            gap: '14px'
          }}
        >
          <BigGreyButton
            onClick={handleClose}
            disableTouchRipple={true}
          >
            Back
          </BigGreyButton>
          <BigBlueButton
            onClick={handleClose}
            disableTouchRipple={true}
          >
            Save
          </BigBlueButton>
        </Stack>
      </ModaLBox>
    </Modal>
  );
};
