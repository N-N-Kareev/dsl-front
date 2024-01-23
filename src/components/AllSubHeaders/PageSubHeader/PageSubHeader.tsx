'use client';

import { Stack } from '@mui/material';
import HeaderAddBtn from './Buttons/AddBtn/HeaderAddBtn';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { FilterModal } from '../../AllModals/FilterModal/FilterModal';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { useEffect } from 'react';

const PageSubHeader = ({
  pageName,
  filter,
  setFilter,
  customPadding
}: {
  pageName: string;
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
  customPadding?: string;
}) => {
  const groups = useSelector((state: State) => state.groups);

  useEffect(() => {
    if (groups.content) {
      setFilter(groups?.content[0]?.id);
    }
  }, [groups.content]);

  return (
    <Stack
      flexDirection={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: customPadding ? customPadding : '42px 40px 43px 40px'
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
        flexDirection={'row'}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: '14px'
        }}
      >
        <FilterModal
          groups={groups}
          filter={filter}
          setFilter={setFilter}
        />
        <HeaderAddBtn isAvaliable={false} />
      </Stack>
    </Stack>
  );
};

export default PageSubHeader;
