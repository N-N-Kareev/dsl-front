import { Modal } from '@mui/material';
import { StyledBackdrop } from '@/public/style';
import { Box } from '@mui/system';
import { BlueButton } from '@/src/styles/muiStyledGlobal';
import { CrossIcon } from '@/public/icons/Cross.icon';

const WidgetConfigurationModal = ({
  openModal,
  handleCloseModal,
}: {
  openModal: boolean;
  handleCloseModal: () => void;
}) => {
  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Box
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '447px',
          height: '492px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            width: '100%',
          }}
        >
          {' '}
          <BlueButton disableTouchRipple={true} onClick={handleCloseModal}>
            <CrossIcon />
          </BlueButton>
        </Box>
      </Box>
    </Modal>
  );
};

export default WidgetConfigurationModal;
