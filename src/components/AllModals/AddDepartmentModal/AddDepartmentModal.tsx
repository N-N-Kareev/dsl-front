import { CrossIcon } from '@/public/icons/Cross.icon';
import { PasteImageIcon } from '@/public/icons/generalPage/PasteImage.icon';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TextFieldConfCustom } from '@/src/styles/muiEditorStyles';
import {
  GrayButton,
  TypographyMontserrat400,
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { Box, Modal, Stack } from '@mui/material';

const AddDepartmentModal = ({
  openModal,
  handleCloseModal
}: {
  openModal: boolean;
  handleCloseModal: () => void;
}) => {
  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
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
          sx={{ width: '100%' }}
        >
          <Stack
            flexDirection={'row'}
            sx={{
              justifyContent: 'space-between',
              width: '100%',
              marginBottom: '26px'
            }}
          >
            <TypographyMontserrat600>
              {'Create a new department'}
            </TypographyMontserrat600>
            <SimpleMUIButton
              isicon
              verysmall
              onClick={() => {
                handleCloseModal();
              }}
            >
              <CrossIcon />
            </SimpleMUIButton>
          </Stack>
          <Stack
            flexDirection={'column'}
            gap={'12px'}
            sx={{
              width: '100%',
              // backgroundColor: 'orange',
              alignItems: 'center',
              marginBottom: '24px'
            }}
          >
            <TypographyMontserrat400 fontSize={'14px'}>
              {'Upload one file'}
            </TypographyMontserrat400>
            <Box>
              <PasteImageIcon />
            </Box>
          </Stack>
          <Stack
            flexDirection={'column'}
            gap={'6px'}
            marginBottom={'24px'}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              {'Department name'}
            </TypographyMontserrat500>
            <TextFieldConfCustom
              placeholder='Enter department name'
              InputLabelProps={{ shrink: false, style: { height: '34px' } }}
              variant='outlined'
              inputProps={{ style: { height: '34px', padding: '0 14px' } }}
            />
          </Stack>
          <Stack
            flexDirection={'row'}
            gap={'14px'}
            sx={{ width: '100%', justifyContent: 'end' }}
          >
            <GrayButton sx={{ height: '44px', width: '140px' }}>
              <TypographyMontserrat500>{'Back'}</TypographyMontserrat500>
            </GrayButton>
            <SimpleMUIButton sx={{ height: '44px' }}>
              <TypographyMontserrat500>{'Save'}</TypographyMontserrat500>
            </SimpleMUIButton>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
};

export default AddDepartmentModal;
