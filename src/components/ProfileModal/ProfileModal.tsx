import { Box } from '@mui/material';

import { data } from './constants';
import { Props } from './interfaces';

import { ModalItem, ModalStyled } from './style';
import { StyledBackdrop } from '@/public/style';

export const ProfileModal = ({ open, setOpen }: Props): JSX.Element => {
  const handleClose = () => setOpen(false);

  return (
    <ModalStyled
      open={open}
      onClose={handleClose}
      BackdropComponent={StyledBackdrop}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          padding: '12px 6px',
          backgroundColor: 'rgba(16, 22, 28)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '10px'
        }}
      >
        {data.map((item, index) => (
          <ModalItem
            key={index}
            index={index}
          >
            {item}
          </ModalItem>
        ))}
      </Box>
    </ModalStyled>
  );
};
