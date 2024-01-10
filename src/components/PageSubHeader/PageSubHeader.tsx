'use client';

import { Stack } from '@mui/material';
import HeaderAddBtn from '../AllSubHeaders/PageSubHeader/Buttons/AddBtn/HeaderAddBtn';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { FilterModal } from '../AllModals/FilterModal/FilterModal';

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
        <FilterModal />
        <HeaderAddBtn
          isAvaliable={false}
          setOpenModal={setOpenModal}
        />
      </Stack>
    </Stack>
  );
};

export default PageSubHeader;
