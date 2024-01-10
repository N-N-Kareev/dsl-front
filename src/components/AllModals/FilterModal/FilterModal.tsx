import { IconButton, Popover } from '@mui/material';
import { Stack } from '@mui/system';
import { useState } from 'react';
import { ModalItemWorking } from '../ProfileModal/style';
import { data } from './constants';
import HeaderFilterBtn from '../../AllSubHeaders/PageSubHeader/Buttons/FilterBtn/HeaderFilterBtn';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { FilterIcon } from '@/public/icons/Filter.icon';

export const FilterModal = () => {
  const [filter, setFilter] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;

  return (
    <>
      <IconButton
        onClick={(e) => handleClick(e)}
        disableTouchRipple
        sx={{
          width: '80px',
          height: '44px',
          borderRadius: '4px',
          backgroundColor: '#4170FF',
          '&:hover': {
            backgroundColor: '#547FFF'
          },
          '&:active': {
            backgroundColor: '#6188FF'
          },
          gap: '8px'
        }}
      >
        <FilterIcon />
        <ArrowUpIcon />
      </IconButton>{' '}
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
        PaperProps={{
          sx: {
            backgroundColor: 'transparent'
          }
        }}
      >
        <Stack
          flexDirection={'column'}
          sx={{
            width: '148px',
            padding: '12px 0',
            borderRadius: '10px',
            backgroundColor: 'rgba(16, 22, 28)',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}
        >
          {data.map((item, index) => (
            <ModalItemWorking
              selected={filter === item}
              key={index}
              onClick={(e) => {
                setFilter(item);
                handleClick(e);
              }}
              sx={{
                cursor: 'pointer',
                p: '10px 0px 10px 24px',
                textTransform: 'capitalize'
              }}
            >
              {item}
            </ModalItemWorking>
          ))}
        </Stack>
      </Popover>
    </>
  );
};
