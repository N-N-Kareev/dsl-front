'use client';

import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { IconButton, Stack } from '@mui/material';
import HeaderFilterBtn from '../PageSubHeader/Buttons/FilterBtn/HeaderFilterBtn';
import { useState } from 'react';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { StorageListModal } from '../../AllModals/StorageListModal/StorageListModal';

export const StorageListSubHeader = (): JSX.Element => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const handleClose = () => {
    setOpenModal(false);
  };

  return (
    <Stack
      flexDirection={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <TypographyMontserrat500 sx={{ fontSize: '32px' }}>
        Storage List
      </TypographyMontserrat500>
      <Stack
        flexDirection={'row'}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: '14px'
        }}
      >
        <HeaderFilterBtn
          isAvaliable
          onClick={() => {}}
        />
        <IconButton
          sx={{
            width: '44px',
            height: '44px',
            justifyContent: 'content',
            alignItems: 'center',
            borderRadius: '4px',

            backgroundColor: '#3D3AB8',
            '&:hover': {
              backgroundColor: '#4441CC'
            },
            '&:active': {
              backgroundColor: '#504DE3'
            }
          }}
          disableTouchRipple={true}
          onClick={() => {
            setOpenModal(true);
          }}
        >
          <PlusIcon />
        </IconButton>
      </Stack>
      <StorageListModal
        open={openModal}
        handleClose={handleClose}
      />
    </Stack>
  );
};
