import { Box } from '@mui/material';

import { data } from './constants';
import { Props } from './interfaces';

import { ModalItem, ModalStyled } from './style';
import { StyledBackdrop } from '@/public/style';
import { Stack } from '@mui/system';

export const ProfileModal = ({ open, setOpen }: Props): JSX.Element => {
  const handleClose = () => setOpen(false);

  return (
    <ModalStyled
      open={open}
      onClose={handleClose}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        sx={{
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
      </Stack>
    </ModalStyled>
  );
};
