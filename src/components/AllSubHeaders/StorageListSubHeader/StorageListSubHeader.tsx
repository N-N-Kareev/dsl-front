'use client';

import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { IconButton, Stack } from '@mui/material';
import HeaderFilterBtn from '../PageSubHeader/Buttons/FilterBtn/HeaderFilterBtn';
import { useState } from 'react';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { StorageListModal } from '../../AllModals/StorageListModal/StorageListModal';
import { FilterModal } from '../../AllModals/FilterModal/FilterModal';

export const StorageListSubHeader = ({
  filter,
  setFilter
}: {
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
}): JSX.Element => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [filterModalOpen, setFilterModalOpen] = useState<boolean>(false);

  const handleFilterModalOpen = () => setFilterModalOpen(true);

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
        List of storage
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
          onClick={handleFilterModalOpen}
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
      <FilterModal
        open={filterModalOpen}
        filter={filter}
        setOpen={setFilterModalOpen}
        setFilter={setFilter}
      />
      <StorageListModal
        open={openModal}
        handleClose={handleClose}
      />
    </Stack>
  );
};
