'use client';

import { Stack, Typography } from '@mui/material';
import HeaderFilterBtn from '../AllSubHeaders/PageSubHeader/Buttons/FilterBtn/HeaderFilterBtn';
import { useState } from 'react';
import HeaderAddBtn from '../AllSubHeaders/PageSubHeader/Buttons/AddBtn/HeaderAddBtn';
import { FilterModal } from '../AllModals/FilterModal/FilterModal';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';

const PageSubHeader = ({
  pageName,
  filter,
  setFilter,
  setOpenModal
}: {
  pageName: string;
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
  setOpenModal?: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [filterModalOpen, setFilterModalOpen] = useState<boolean>(false);

  const handleFilterModalOpen = () => setFilterModalOpen(true);

  return (
    <Stack
      direction={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <TypographyMontserrat500
        sx={{
          fontSize: '32px'
        }}
      >
        {pageName}
      </TypographyMontserrat500>
      <Stack
        direction={'row'}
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
        <HeaderAddBtn
          isAvaliable={false}
          setOpenModal={setOpenModal}
        />
      </Stack>
      <FilterModal
        open={filterModalOpen}
        filter={filter}
        setOpen={setFilterModalOpen}
        setFilter={setFilter}
      />
    </Stack>
  );
};

export default PageSubHeader;
