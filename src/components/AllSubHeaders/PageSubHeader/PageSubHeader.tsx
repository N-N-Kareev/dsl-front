'use client';

import { Stack, Typography } from '@mui/material';
import { Box } from '@mui/system';
import HeaderFilterBtn from './Buttons/FilterBtn/HeaderFilterBtn';
import { useState } from 'react';
import HeaderAddBtn from './Buttons/AddBtn/HeaderAddBtn';
import { FilterModal } from '../../FilterModal/FilterModal';

const PageSubHeader = ({
  pageName,
  filter,
  setFilter
}: {
  pageName: string;
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const [filterModalOpen, setFilterModalOpen] = useState<boolean>(false);

  const handleFilterModalOpen = () => setFilterModalOpen(true);

  return (
    <Stack
      flexDirection={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <Typography
        sx={{
          fontFamily: 'Montserrat',
          fontSize: '32px',
          fontWeight: '500',
          color: '#FFFFFF'
        }}
      >
        {pageName}
      </Typography>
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
        <HeaderAddBtn isAvaliable={false} />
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
