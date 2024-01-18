import { ExitIcon } from '@/public/icons/Exit.icon';
import { IconButtonWithoutBackground } from '@/src/styles/muiStyledGlobal';
import { Popover } from '@mui/material';
import { Stack } from '@mui/system';
import { useEffect, useState } from 'react';
import { ModalItemWorking } from '../AllModals/ProfileModal/style';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { redirect, useRouter, useSearchParams } from 'next/navigation';
import { type } from 'os';
import path from 'path';

export const PopoverButton = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;

  const [departmentId, setDepartmentId] = useState<string>('');
  const searchParams = useSearchParams();

  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);
  const logout = () => {
    const logout = String(process.env.NEXT_PUBLIC_LOGOUT);
    sessionStorage.clear();
    window.location.href = logout;
  };
  const router = useRouter();
  const myProfile = () => {
    router.push(sanitizePath(`/my_profile?departmentId=${departmentId}`));
  };

  const buttons = [
    { name: 'My profile', function: myProfile },
    { name: 'Setting', function: () => {} },
    { name: 'Exit', function: logout }
  ];
  return (
    <>
      {' '}
      <IconButtonWithoutBackground
        onClick={handleClick}
        disableTouchRipple={true}
      >
        <ExitIcon />
      </IconButtonWithoutBackground>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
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
            padding: '12px 6px',
            borderRadius: '10px',
            backgroundColor: 'rgba(16, 22, 28)',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}
        >
          {buttons.map((item, index) => (
            <ModalItemWorking
              selected={false}
              key={index}
              onClick={(e) => {
                item.function();
                handleClick(e);
              }}
              sx={{
                cursor: 'pointer',
                p: '10px 0px 10px 24px',
                textTransform: 'capitalize'
              }}
            >
              {item.name}
            </ModalItemWorking>
          ))}
        </Stack>
      </Popover>
    </>
  );
};
