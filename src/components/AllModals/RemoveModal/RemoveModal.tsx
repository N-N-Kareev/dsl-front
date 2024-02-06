import { Stack } from '@mui/system';
import { Modal } from '@mui/material';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { BackMUIButton, SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { StyledBackdrop } from '@/public/style';

interface RemoveModalProps {
  openModal: boolean;
  handleCloseModal: React.Dispatch<React.SetStateAction<boolean>>;
  handleDelete: () => void;
}

export const RemoveModal = (props: RemoveModalProps) => {
  const { openModal, handleCloseModal, handleDelete } = props;
  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems={'flex-start'}
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px',
          height: '137px',
          width: '450px',
          gap: '24px'
        }}
      >
        <TypographyMontserrat600>Remove</TypographyMontserrat600>
        <TypographyMontserrat500 fontSize={'14px'}>
          Do you really want to delete it?
        </TypographyMontserrat500>
        <Stack
          direction={'row'}
          justifyContent={'flex-end'}
          sx={{ width: '100%', gap: '14px' }}
        >
          <BackMUIButton
            sx={{ height: '44px' }}
            onClick={() => handleCloseModal(false)}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Cancel
            </TypographyMontserrat500>
          </BackMUIButton>
          <SimpleMUIButton
            sx={{ height: '44px' }}
            onClick={() => {
              handleDelete();
              handleCloseModal(false);
            }}
          >
            <TypographyMontserrat500 fontSize={'14px'}>
              Ok
            </TypographyMontserrat500>
          </SimpleMUIButton>
        </Stack>
      </Stack>
    </Modal>
  );
};
