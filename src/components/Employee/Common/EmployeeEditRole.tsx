'use client';

import { Button, Popover, Stack } from '@mui/material';
import React, { useState } from 'react';
import { ModalItem } from '../../AllModals/ProfileModal/style';
import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { PlusInCircle } from '@/public/icons/PlusInCircle.icon';
import {
  BigLightBlueButton,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { Role, RolesData } from '@/src/store/counter/rolesSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { CreateRoleModal } from '../../AllModals/CreateRoleModal/CreateRoleModal';

export const EmployeeEditRole = ({
  name,
  id,
  setRoleObjField
}: {
  name: string;
  id: string;
  setRoleObjField: React.Dispatch<React.SetStateAction<Role>>;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [createRole, setCreateRole] = useState(false);

  const handleCloseCreateRoleModal = () => {
    setCreateRole(false);
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const roles: RolesData = useSelector((state: State) => state.roles);

  const open = Boolean(anchorEl);
  const openId = open ? 'simple-popper' : undefined;

  return (
    <>
      <CreateRoleModal
        open={createRole}
        handleClose={handleCloseCreateRoleModal}
      />
      <Button
        onClick={handleClick}
        sx={{
          border: '1px solid rgba(255, 255, 255, 0.15)',
          width: '115px',
          height: '36px',
          display: 'flex',
          justifyContent: 'space-between',
          textTransform: 'capitalize'
        }}
        endIcon={<ArrowUpIcon />}
        disableTouchRipple
      >
        <TypographyMontserrat500
          noWrap
          sx={{ fontSize: '16px', maxWidth: '100px', textOverflow: 'ellipsis' }}
        >
          {name}
        </TypographyMontserrat500>
      </Button>
      <Popover
        id={openId}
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
            border: '1px solid rgba(255, 255, 255, 0.15)',
            overflowY: 'auto',
            overflowX: 'hidden',
            '&::-webkit-scrollbar': {
              width: '4px',
              height: '0px'
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent'
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#D9D9D9',
              borderRadius: '8px'
            },
            scrollbarWidth: 'thin',
            scrollbarColor: 'transparent'
          }}
        >
          {roles.content.map((roleItem, index) => (
            <ModalItem
              index={index}
              key={roleItem.id}
              onClick={(e) => {
                setRoleObjField(roleItem);
                handleClick(e);
              }}
              sx={{
                cursor: 'pointer',
                p: '10px 0px 10px 24px',
                height: 'auto',
                paddingRight: '10px'
              }}
            >
              <TypographyMontserrat500
                sx={{ wordBreak: 'break-word', fontSize: '14px' }}
              >
                {roleItem.name}
              </TypographyMontserrat500>
            </ModalItem>
          ))}
          <Stack
            alignItems={'center'}
            marginTop='10px'
          >
            <BigLightBlueButton
              sx={{
                width: '250px',
                height: '34px',
                textTransform: 'initial'
              }}
              disableTouchRipple
              onClick={() => {
                setCreateRole(!createRole);
              }}
            >
              <Stack
                alignItems={'center'}
                direction={'row'}
                gap={'5px'}
              >
                <PlusInCircle />
                <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                  Add a new role
                </TypographyMontserrat500>
              </Stack>
            </BigLightBlueButton>
          </Stack>
        </Stack>
      </Popover>
    </>
  );
};
