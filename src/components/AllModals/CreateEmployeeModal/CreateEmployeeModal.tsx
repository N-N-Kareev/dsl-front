import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { StyledBackdrop } from '@/public/style';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';

import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  BigBlueButton,
  BigGreyButton,
  IconButtonWithoutBackground,
  ModaLBox
} from '@/src/styles/muiStyledGlobal';
import { Modal, Stack } from '@mui/material';

export const CreateEmployeeModal = ({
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
            Invite a new employee
          </TypographyMontserrat600>
        </Stack>
        <Stack
          direction={'column'}
          sx={{ gap: '24px', width: '100%', margin: '42px 0 40px 0' }}
        >
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Name*
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Last name*
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter last name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              E-mail*
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter e-mail'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Phone number
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter phone number'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'column'}
            sx={{
              width: '100%',
              borderRadius: '6px',
              gap: '6px'
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Role*
            </TypographyMontserrat500>
            <Stack
              direction={'row'}
              sx={{
                width: '100%',
                height: '34px',
                padding: '0 16px',
                boxSizing: 'border-box',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderRadius: '6px',
                backgroundColor: '#FFFFFF30'
              }}
            >
              <TypographyMontserrat500
                sx={{ color: '#FFFFFF70', fontSize: '13px' }}
              >
                Choose role
              </TypographyMontserrat500>
              <IconButtonWithoutBackground disableTouchRipple={true}>
                <ArrowUpIcon />
              </IconButtonWithoutBackground>
            </Stack>
          </Stack>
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
