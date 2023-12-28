'use client';

import { Header } from '@/src/components/Header/Header';
import { MyProfileCard } from '@/src/components/MyProfile/MyProfileCard';
import { MyProfileLogs } from '@/src/components/MyProfile/MyProfileLogs';
import { MyProfileNotification } from '@/src/components/MyProfile/MyProfileNotification';
import { ScriptTableRowInterface } from '@/src/components/AllTables/ScriptsTable/constants';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { WrapperBox, ContentWrapper } from '@/src/styles/muiStyledGlobal';
import { Box } from '@mui/system';
import { useEffect, useState } from 'react';
import { store } from '@/src/store/store';
import { getCompany } from '@/src/store/actions/getCompany';
import { Company } from '@/src/store/counter/companySlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { getUser } from '@/src/store/actions/getUser';
import { User } from '@/src/store/counter/userSlice';
import { useQuery } from 'react-query';
import { getUserRequest } from '@/src/requests/getUserRequest';
import { getCompanyRequest } from '@/src/requests/getCompanyRequest';
import { CustomSnackBar } from '@/src/components/CustomSnackBar/CustomSnackBar';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';
import { checkRole } from '@/src/requests/checkRole';

export default function MyProfile(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [page, setPage] = useState(1);
  const [dataPage, setDataPage] = useState<ScriptTableRowInterface[] | null>(
    null
  );
  const [filteredData, setFilteredData] = useState<
    ScriptTableRowInterface[] | []
  >([]);
  const [role, setRole] = useState<string>('');

  useEffect(() => {
    const asyncCheckRole = async () => {
      const data = await checkRole();
      if (data) {
        setRole(data.name);
      }
    };

    asyncCheckRole();
  }, []);

  useEffect(() => {
    const startIndex = (page - 1) * 8;
    const endIndex = startIndex + 8;
    setDataPage(filteredData.slice(startIndex, endIndex));
  }, [filteredData, page]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  useEffect(() => {
    store.dispatch(getCompany(false));
    store.dispatch(getUser());
  }, []);
  const [errorList, setErrorList] = useState<string[]>([]);

  const { error: isErrorUser } = useQuery('dataUser', getUserRequest);
  const { error: isErrorCompany } = useQuery(['dataCompany', false], () =>
    getCompanyRequest(false)
  );

  useEffect(() => {
    if (isErrorUser) {
      setErrorList((prevErrors) => [
        ...prevErrors,
        'Error while executing request of user'
      ]);
    }
    if (isErrorCompany) {
      setErrorList((prevErrors) => [
        ...prevErrors,
        'Error while executing request of company'
      ]);
    }
  }, [isErrorUser, isErrorCompany]);

  const handleCloseSnackBar = (index: number) => {
    setErrorList((prevErrors) => {
      const updatedErrors = [...prevErrors];
      updatedErrors.splice(index, 1);
      return updatedErrors;
    });
  };

  const user: User = useSelector((state: State) => state.user);
  const company: Company = useSelector((state: State) => state.company);

  console.log(user);

  return (
    <WrapperBox>
      {errorList.map((error, index) => (
        <CustomSnackBar
          key={index}
          title={error}
          handleClose={() => handleCloseSnackBar(index)}
        />
      ))}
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
        <Box
          sx={{
            height: '90vh',
            overflowY: 'scroll',
            '&::-webkit-scrollbar': {
              display: 'none'
            }
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '42px 40px 43px 40px'
            }}
          >
            <TypographyMontserrat500 sx={{ fontSize: '32px' }}>
              My profile
            </TypographyMontserrat500>
          </Box>
          <MyProfileCard
            user={user}
            role={role}
            companyName={company.name}
          />
          <MyProfileLogs />
          <MyProfileNotification />
        </Box>
      </ContentWrapper>
    </WrapperBox>
  );
}
