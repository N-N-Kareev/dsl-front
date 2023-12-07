'use client';

import { Typography } from '@mui/material';
import { Box } from '@mui/system';
import HeaderFilterBtn from '../AllSubHeaders/PageSubHeader/Buttons/FilterBtn/HeaderFilterBtn';
import { useState } from 'react';
import HeaderAddBtn from '../AllSubHeaders/PageSubHeader/Buttons/AddBtn/HeaderAddBtn';
import { FilterModal } from '../FilterModal/FilterModal';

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
    <Box
      sx={{
        display: 'flex',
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
      <Box
        sx={{
          display: 'flex',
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
      </Box>
      <FilterModal
        open={filterModalOpen}
        filter={filter}
        setOpen={setFilterModalOpen}
        setFilter={setFilter}
      />
    </Box>
  );
};

export default PageSubHeader;
