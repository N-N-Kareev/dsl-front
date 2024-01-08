'use client';

import { AccessSettingsSubHeader } from '@/src/components/AllSubHeaders/AccessSettingsSubHeader/AccessSettingsSubHeader';
import { Header } from '@/src/components/Header/Header';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Alert, IconButton, Snackbar, Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import { buttons } from './constants';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { DataAccessTable } from '@/src/components/AllTables/DataAccessTable/DataAccessTable';
import { ComponentAccessTable } from '@/src/components/AllTables/ComponentAccessTable/ComponentAccessTable';
import { StorageAccessTable } from '@/src/components/AllTables/StorageAccessTable/StorageAccessTable';
import { store } from '@/src/store/store';
import { getCompany } from '@/src/store/actions/getCompany';
import { Company } from '@/src/store/counter/companySlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { useQuery } from 'react-query';
import { getCompanyRequest } from '@/src/requests/getCompanyRequest';
import { CustomSnackBar } from '@/src/components/CustomSnackBar/CustomSnackBar';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

export default function AccessSettings(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [activeButton, setActiveButton] = useState<string>('Administrator');
  const [createRole, setCreateRole] = useState<boolean>(false);

  useEffect(() => {
    store.dispatch(getCompany(false));
  }, []);

  const company: Company = useSelector((state: State) => state.company);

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
          openSearch={false}
          setBarOpen={setBarOpen}
        />
        <AccessSettingsSubHeader
          companyName={company.name}
          createRole={createRole}
          setCreateRole={setCreateRole}
        />
        <Stack
          direction={'column'}
          sx={{
            gap: '32px',
            padding: '0 40px 71px 40px',
            alignItems: 'start'
          }}
        >
          <Stack
            direction={'row'}
            sx={{
              width: '100%',
              height: '34px',
              paddingBottom: '4px',
              borderBottom: '1px solid #FFFFFF26',
              gap: '4px'
            }}
          >
            {buttons.map((item, index) => (
              <TabMUIButton
                key={index}
                selected={activeButton === item}
                onClick={() => setActiveButton(item)}
                sx={{
                  padding: '0',
                  margin: '0'
                }}
              >
                <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                  {item}
                </TypographyMontserrat500>
              </TabMUIButton>
            ))}
            <IconButton
              onClick={() => {
                setCreateRole(true);
              }}
              disableTouchRipple={true}
              sx={{
                width: '44px',
                height: '34px',
                borderRadius: '6px 6px 0 0',
                backgroundColor: '#547FFF',
                '&:hover': {
                  backgroundColor: '#4170FF'
                },
                '&:active': {
                  backgroundColor: '#4170FF'
                }
              }}
            >
              <PlusIcon />
            </IconButton>
          </Stack>
          <Stack
            direction={'column'}
            sx={{
              gap: '32px',
              alignItems: 'start',
              width: '100%',
              height: '65vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              justifyContent: 'start',
              '&::-webkit-scrollbar': {
                display: 'none'
              }
            }}
          >
            <Stack
              direction={'row'}
              sx={{
                width: '100%',
                gap: '14px'
              }}
            >
              <DataAccessTable />
              <ComponentAccessTable />
            </Stack>
            <StorageAccessTable />
          </Stack>
        </Stack>
      </ContentWrapper>
    </WrapperBox>
  );
}
