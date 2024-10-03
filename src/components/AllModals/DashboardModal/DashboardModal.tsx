import { Box, Modal } from '@mui/material';
import { ModalDashboard } from './ModalDashboard';
import { StyledBackdrop } from '@/public/style';
import {Dashboard} from "@/src/store/counter/dashboardsSlice";

const DashboardModal = ({
  openModal,
  onSelect,
  handleCloseModal
}: {
  openModal: boolean;
  handleCloseModal: () => void;
  onSelect: (dashboard: Dashboard) => void;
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
        <ModalDashboard onSelect={onSelect} handleCloseModal={handleCloseModal} />
      </Box>
    </Modal>
  );
};

export default DashboardModal;
