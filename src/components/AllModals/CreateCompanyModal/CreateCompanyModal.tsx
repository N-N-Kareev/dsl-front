import { PictureSmallIcon } from '@/public/icons/PictureSmall.icon';
import { EmptyImageIcon } from '@/public/icons/createCompanyPage/EmptyImage.icon';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { Box, Modal, Stack } from '@mui/material';

export const CreateCompanyModal = ({
  openModal,
  singlePage
}: {
  openModal: boolean;
  singlePage?: boolean;
}) => {
  return (
    <Modal
      open={openModal}
      onClose={() => {}}
      hideBackdrop={singlePage}
      disableAutoFocus={singlePage}
    >
      <Box
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Stack
          flexDirection={'column'}
          gap={'24px'}
          sx={{ width: '100%' }}
        >
          <TypographyMontserrat600 fontSize={'16px'}>
            {'Create a new company'}
          </TypographyMontserrat600>
          <Stack
            flexDirection={'row'}
            sx={{ alignItems: 'center' }}
          >
            <Stack
              flexDirection={'row'}
              sx={{
                backgroundColor: '#727170',
                width: '100px',
                height: '100px',
                borderRadius: '12px',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '24px'
              }}
            >
              <EmptyImageIcon />
            </Stack>
            <SimpleMUIButton
              sx={{ width: '170px', height: '44px' }}
              selected
            >
              <TypographyMontserrat500 textTransform={'initial'}>
                {'Add an emblem'}
              </TypographyMontserrat500>
            </SimpleMUIButton>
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
              Company name*
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter company name'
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
              Address
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter address'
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
              Site
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter site'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <SimpleMUIButton sx={{ width: '100%', height: '44px' }}>
            <TypographyMontserrat500>{'Save'}</TypographyMontserrat500>
          </SimpleMUIButton>
        </Stack>
      </Box>
    </Modal>
  );
};
