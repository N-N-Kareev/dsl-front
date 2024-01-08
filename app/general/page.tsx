'use client';

import { GeneralSubHeader } from '@/src/components/GeneralPageComponents/GeneralSubHeader/GeneralSubHeader';
import { Header } from '@/src/components/Header/Header';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Grid, Stack } from '@mui/material';
import { useEffect, useState } from 'react';

import GeneralPageTable from '@/src/components/GeneralPageComponents/GeneralPageTable/GeneralPageTable';
import { generalTableData } from './const';

import GeneralPagePieChart from '@/src/components/GeneralPageComponents/GeneralPagePieChart/GeneralPagePieChart';
import GeneralPageBarChart from '@/src/components/GeneralPageComponents/GeneralPageBarChart/GeneralPageBarChart';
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
import { checkRole } from '@/src/requests/checkRole';

import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

export default function GeneralPage(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);

  const tileHeight: string = 'calc((100vh - 300px) / 2)';

  useEffect(() => {
    store.dispatch(getUser());
    store.dispatch(getCompany(false));
  }, []);

  const user: User = useSelector((state: State) => state.user);
  const company: Company = useSelector((state: State) => state.company);

  // const [errorList, setErrorList] = useState<string[]>([]);

  // const { error: isErrorUser } = useQuery('dataUser', getUserRequest);
  // const { error: isErrorRole } = useQuery('dataRole', checkRole);
  // const { error: isErrorCompany } = useQuery(['dataCompany', false], () =>
  //   getCompanyRequest(false)
  // );

  // useEffect(() => {
  //   if (isErrorUser) {
  //     setErrorList((prevErrors) => [
  //       ...prevErrors,
  //       'Error while executing request of user'
  //     ]);
  //   }
  //   if (isErrorCompany) {
  //     setErrorList((prevErrors) => [
  //       ...prevErrors,
  //       'Error while executing request of company'
  //     ]);
  //   }

  //   if (isErrorRole) {
  //     setErrorList((prevErrors) => [
  //       ...prevErrors,
  //       'Error while executing request of role'
  //     ]);
  //   }
  // }, [isErrorUser, isErrorCompany]);

  // const handleCloseSnackBar = (index: number) => {
  //   setErrorList((prevErrors) => {
  //     const updatedErrors = [...prevErrors];
  //     updatedErrors.splice(index, 1);
  //     return updatedErrors;
  //   });
  // };

  return (
    <WrapperBox>
      {/* {errorList.map((error, index) => (
        <CustomSnackBar
          key={index}
          handleClose={() => handleCloseSnackBar(index)}
          title={error}
        />
      ))} */}
      <SidebarProcedural
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper>
        <Header
          openSearch={false}
          setBarOpen={setBarOpen}
          useDepartmentMenu
          addDepartmentButton
        />
        <Grid
          display={'grid'}
          gridTemplateRows={'auto 1fr'}
          sx={{
            width: '100%',
            height: '100%'
          }}
        >
          {' '}
          <GeneralSubHeader
            name={user.firstName}
            companyName={company.name}
            subHeaderPadding='42px 40px 43px 40px'
          />
          <Grid
            gridTemplateRows={`${tileHeight} ${tileHeight}`}
            sx={{
              display: 'grid',
              width: 'calc(100% - 80px)',
              height: 'calc(100% - 51px)',
              margin: '0 40px 40px 40px',
              gap: '7px',
              border: '3px solid #3D3AB8'
            }}
          >
            <Grid
              display={'grid'}
              gridTemplateColumns={'1fr 1fr'}
              gap={'7px'}
              sx={{
                width: '100%',
                height: '100%'
              }}
            >
              <Stack
                sx={{
                  height: '100%',
                  width: '100%',
                  backgroundColor: '#10161C80',
                  borderRadius: '14px',
                  overflow: 'hidden'
                }}
              >
                <Grid
                  display={'grid'}
                  gridTemplateRows={'44px 1fr'}
                  sx={{
                    overflow: 'hidden'
                  }}
                >
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <TypographyMontserrat500 fontSize={'20px'}>
                      {'Chart'}
                    </TypographyMontserrat500>
                  </Stack>
                  <GeneralPagePieChart height={`calc(${tileHeight} - 44px)`} />
                </Grid>
              </Stack>
              <Stack
                sx={{
                  height: '100%',
                  width: '100%',
                  backgroundColor: '#10161C80',
                  borderRadius: '14px',
                  overflow: 'hidden'
                }}
              >
                <Grid
                  display={'grid'}
                  gridTemplateRows={'44px 1fr'}
                  sx={{
                    overflow: 'hidden'
                  }}
                >
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <TypographyMontserrat500 fontSize={'20px'}>
                      {'Chart'}
                    </TypographyMontserrat500>
                  </Stack>
                  <GeneralPageBarChart height={`calc(${tileHeight} - 44px)`} />
                </Grid>
              </Stack>
            </Grid>
            <Grid
              display={'grid'}
              gridTemplateColumns={'1fr 1fr'}
              gap={'7px'}
              sx={{
                width: '100%',
                height: '100%'
              }}
            >
              <Grid
                display={'grid'}
                gridTemplateRows={'44px 1fr'}
                sx={{
                  backgroundColor: '#10161C80',
                  borderRadius: '14px',
                  overflow: 'hidden'
                }}
              >
                <Stack
                  flexDirection={'row'}
                  sx={{
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <TypographyMontserrat500 fontSize={'20px'}>
                    {'Table'}
                  </TypographyMontserrat500>
                </Stack>
                <Stack
                  flexDirection={'row'}
                  sx={{
                    overflowY: 'auto',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                    '&::-webkit-scrollbar': {
                      display: 'none'
                    }
                  }}
                >
                  <GeneralPageTable generalTableData={generalTableData} />
                </Stack>
              </Grid>
              <Stack
                sx={{
                  height: '100%',
                  width: '100%'
                }}
              ></Stack>
            </Grid>
          </Grid>
        </Grid>
      </ContentWrapper>
    </WrapperBox>
  );
}
