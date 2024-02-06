import { MoreMenuIcon } from '@/public/icons/MoreMenu.icon';
import { LightBlueIconButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Popover } from '@mui/material';
import { Stack } from '@mui/system';
import { useState } from 'react';
import { ModalItemWorking } from '../../ProfileModal/style';
import { UseFieldArrayAppend, UseFieldArrayRemove } from 'react-hook-form';
import { Component } from '@/src/store/counter/componentSlice';

interface Props {
  append: UseFieldArrayAppend<Component, 'generators'>;
  remove: UseFieldArrayRemove;
  index: number;
}

export const PopoverComponentButton = ({ append, remove, index }: Props) => {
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
      <LightBlueIconButton
        disableTouchRipple={true}
        onClick={(e) => handleClick(e)}
      >
        <MoreMenuIcon />
      </LightBlueIconButton>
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
            width: '150px',
            padding: '12px 0',
            borderRadius: '10px',
            backgroundColor: 'rgba(16, 22, 28)',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}
        >
          {['Append', 'Remove'].map((item) => (
            <ModalItemWorking
              selected={false}
              key={item}
              onClick={(e) => {
                handleClick(e);
                if (item === 'Append') {
                  append({
                    eventType: '',
                    action: '',
                    selector: ''
                  });
                } else {
                  remove(index);
                }
              }}
              sx={{
                cursor: 'pointer',
                p: '10px 0px 10px 24px',
                textTransform: 'capitalize'
              }}
            >
              <TypographyMontserrat500
                noWrap
                sx={{ fontSize: '14px', lineHeight: 1 }}
              >
                {item}
              </TypographyMontserrat500>
            </ModalItemWorking>
          ))}
        </Stack>
      </Popover>
    </>
  );
};
