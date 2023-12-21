'use client';

import { EmployeeBody } from '@/src/components/Employee/EmployeeBody';
import { EmployeeHeader } from '@/src/components/Employee/EmployeeHeader';
import { EmployeeSearchBar } from '@/src/components/Employee/EmployeeSearchBar';
import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { WrapperBox, ContentWrapper } from '@/src/styles/muiStyledGlobal';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useEffect, useState } from 'react';

import dayjs from 'dayjs';
import updateLocale from 'dayjs/plugin/updateLocale';
import { store } from '@/src/store/store';
import { getCompany } from '@/src/store/actions/getCompany';
import { Company } from '@/src/store/counter/companySlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';

export default function Employee(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    store.dispatch(getCompany(false));
  }, []);

  const company: Company = useSelector((state: State) => state.company);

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
          <EmployeeHeader companyName={company.name} />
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
