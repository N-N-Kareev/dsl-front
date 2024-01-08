'use client';

import { EmployeeBody } from '@/src/components/Employee/EmployeeBody';
import { EmployeeHeader } from '@/src/components/Employee/EmployeeHeader';
import { EmployeeSearchBar } from '@/src/components/Employee/EmployeeSearchBar';
import { Header } from '@/src/components/Header/Header';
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
import { useQuery } from 'react-query';
import { getCompanyRequest } from '@/src/requests/getCompanyRequest';
import { CustomSnackBar } from '@/src/components/CustomSnackBar/CustomSnackBar';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

export default function Employee(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);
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

  // const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  // const { error } = useQuery(['dataCompany', false], () =>
  //   getCompanyRequest(false)
  // );

  // const handleCloseSnackBar = () => {
  //   setOpenSnackBar(false);
  // };

  return (
    <WrapperBox>
      {/* {!!error && openSnackBar && (
        <CustomSnackBar
          title='Error while executing request of company'
          handleClose={handleCloseSnackBar}
        />
      )} */}
      <SidebarProcedural
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper>
        <Header
          openSearch={true}
          setBarOpen={setBarOpen}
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
