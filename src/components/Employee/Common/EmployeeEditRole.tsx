import { DataCalendar } from '@/public/icons/DataCalendar.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { Box, Button, Popover, Stack } from '@mui/material';
import { useState } from 'react';
import { ModalItem } from '../../AllModals/ProfileModal/style';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { PlusInCircle } from '@/public/icons/PlusInCircle.icon';

interface EmployeeEditRoleProps {
  role: string;
}

export const EmployeeEditRole = ({ role }: EmployeeEditRoleProps) => {
  const [select, setSelect] = useState('');
  const componentList = ['Administrator', 'Moderator', 'Manager'];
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
      <Button
        onClick={handleClick}
        sx={{
          border: '1px solid rgba(255, 255, 255, 0.15)',
          height: '36px',
          display: 'flex',
          justifyContent: 'space-between',
          textTransform: 'capitalize'
        }}
        endIcon={<ArrowUpIcon />}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          {role}
        </TypographyMontserrat500>
      </Button>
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
            width: '278px',
            height: '145px',
            padding: '12px 0',
            borderRadius: '10px',
            backgroundColor: 'rgba(16, 22, 28)',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}
        >
          {componentList.map((item, index) => (
            <ModalItem
              index={index}
              onClick={(e) => {
                setSelect(item);
                handleClick(e);
              }}
              sx={{ cursor: 'pointer', p: '10px 0px 10px 24px' }}
            >
              {item}
            </ModalItem>
          ))}
          <Stack
            alignItems={'center'}
            // direction={'row'}
          >
            <SimpleMUIButton
              sx={{
                width: '250px',
                height: '34px'
              }}
            >
              <Stack
                alignItems={'center'}
                direction={'row'}
                gap={'5px'}
              >
                <PlusInCircle />
                <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                  add
                </TypographyMontserrat500>
              </Stack>
            </SimpleMUIButton>
          </Stack>
        </Stack>
      </Popover>
    </>
  );
};
