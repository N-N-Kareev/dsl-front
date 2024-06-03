import { Box, Modal } from '@mui/material';
import { StorageTable } from './StorageTable';
import { StyledBackdrop } from '@/public/style';
import { Storage } from '@/src/store/counter/storagesSlice';

const StorageModal = ({
                             openModal,
                             handleCloseModal,
                        onStorageClose
                           }: {
  openModal: boolean;
  handleCloseModal: () => void;
  onStorageClose: (data: Storage) => void;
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
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <StorageTable onStorageClose={onStorageClose} handleCloseModal={handleCloseModal} />
      </Box>
    </Modal>
  );
};

export default StorageModal;
