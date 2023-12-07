import { Box, Modal } from '@mui/material';

import { data } from './constants';
import { Props } from './interfaces';

import { Item } from './style';
import { StyledBackdrop } from '@/public/style';

export const FilterModal = ({
  open,
  filter,
  setOpen,
  setFilter,
}: Props): JSX.Element => {
  const handleClose = () => setOpen(false);

  const handleItemClick = (item: string, event: React.ChangeEvent<unknown>) => {
    setFilter(item);
    handleClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      sx={{
        width: '150px',
        height: '224px',
        position: 'fixed',
        top: '17.5vh',
        left: '87.5vw',
      }}
      BackdropComponent={StyledBackdrop}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          padding: '12px 0',
          backgroundColor: 'rgba(16, 22, 28)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '10px',
        }}
      >
        {data.map((item, index) => (
          <Item
            item={item}
            filter={filter}
            key={index}
            onClick={(event) => {
              handleItemClick(item, event);
            }}
          >
            {item}
          </Item>
        ))}
      </Box>
    </Modal>
  );
};
