'use client';

import { FilterTwoIcon } from '@/public/icons/FilterTwo.icon';
import { SearchIcon } from '@/public/icons/Search.icon';
import { EmployeeBody } from '@/src/components/Employee/EmployeeBody';
import { EmployeeHeader } from '@/src/components/Employee/EmployeeHeader';
import { EmployeeSearchBar } from '@/src/components/Employee/EmployeeSearchBar';
import { Header } from '@/src/components/Header/Header';
import { input, FilterButton } from '@/src/components/Header/style';
import { ScriptTableRowInterface } from '@/src/components/ScriptsTable/constants';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { WrapperBox, ContentWrapper } from '@/src/styles/muiStyledGlobal';
import { InputAdornment, TextField } from '@mui/material';
import { Box } from '@mui/system';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useEffect, useState } from 'react';

const seacrProps = {
  width: '550px',
  height: '34px',
  background: 'rgba(255, 255, 255, 0.15)',
  borderRadius: '5px',
  color: ' #D3D6E7',
  fontFamily: 'Montserrat',
  fontSize: '14px',
  fontStyle: 'normal',
  fontWeight: '500',
  lineHeight: '8px',
  '& input::placeholder': {
    color: ' #D3D6E7',
    fontFamily: 'Montserrat',
    fontSize: '14px',
    fontStyle: 'normal',
    fontWeight: '500',
    lineHeight: '8px'
  }
};
import dayjs from 'dayjs';
import updateLocale from 'dayjs/plugin/updateLocale';

export default function Employee(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [searchValue, setSearchValue] = useState('');
  const handleSearchOpen = () => {
    setOpenBar(false);
  };
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.toLowerCase();
    setSearchValue(value);
  };
  dayjs.extend(updateLocale);
  dayjs.updateLocale('en', {
    weekStart: 1
  });
  return (
    <WrapperBox>
      <SideBar
        openBar={openBar}
        setOpenBar={setOpenBar}
      />
      <ContentWrapper>
        <Header
          openSearch={true}
          setOpenBar={setOpenBar}
          useDepartmentMenu
        />
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <EmployeeHeader
            name={'asd'}
            companyName='next'
          />

          <EmployeeSearchBar />
          <EmployeeBody />
        </LocalizationProvider>
      </ContentWrapper>
    </WrapperBox>
  );
}
