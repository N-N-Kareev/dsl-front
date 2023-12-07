import { StyledBackdrop } from '@/public/style';
import { Modal, TextField } from '@mui/material';
import { Box } from '@mui/system';
import { FilterButton, input } from '@/src/components/Header/style';
import {
  TextFieldConfCustom,
  TypographyMontserrat500
} from '@/src/styles/muiEditorStyles';
import { InfoCustomInput } from './InfoCustomInput';
import { widgetInfoFakeData } from './fakeData';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { BlueButton } from '@/src/styles/muiStyledGlobal';
interface ModalProps {
  openModal: boolean;
  handleCloseModal: () => void;
}

export const WidgetInfoModal = ({
  openModal,
  handleCloseModal
}: ModalProps) => {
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
          width: '430px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Widget
          </TypographyMontserrat500>
          <BlueButton
            disableTouchRipple={true}
            onClick={handleCloseModal}
          >
            <CrossIcon />
          </BlueButton>
        </Box>
        <Box sx={{ mt: '24px' }}>
          {widgetInfoFakeData.map((item, key) => (
            <InfoCustomInput
              key={key}
              id={key}
              label={item.label}
              description={item.description}
            />
          ))}
        </Box>
      </Box>
    </Modal>
  );
};
