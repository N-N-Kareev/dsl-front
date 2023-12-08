'use client';

import { EmployeeBody } from '@/src/components/Employee/EmployeeBody';
import { EmployeeHeader } from '@/src/components/Employee/EmployeeHeader';
import { EmployeeSearchBar } from '@/src/components/Employee/EmployeeSearchBar';
import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { WrapperBox, ContentWrapper } from '@/src/styles/muiStyledGlobal';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useState } from 'react';

import dayjs from 'dayjs';
import updateLocale from 'dayjs/plugin/updateLocale';

export default function Employee(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [searchValue, setSearchValue] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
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
          <EmployeeHeader companyName='next' />

          <EmployeeSearchBar
            value={searchValue}
            handleChange={handleInputChange}
          />
          <EmployeeBody searchValue={searchValue} />
        </LocalizationProvider>
      </ContentWrapper>
    </WrapperBox>
  );
}
