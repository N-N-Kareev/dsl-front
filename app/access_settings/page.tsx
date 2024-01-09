'use client';

import { AccessSettingsSubHeader } from '@/src/components/AllSubHeaders/AccessSettingsSubHeader/AccessSettingsSubHeader';
import { IconButton, Stack } from '@mui/material';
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
import { useSearchParams } from 'next/navigation';
import { getRoles } from '@/src/store/actions/getRoles';
import { RolesData } from '@/src/store/counter/rolesSlice';
import { Loading } from '@/src/components/Loading/Loading';

export default function AccessSettings(): JSX.Element {
  const [createRole, setCreateRole] = useState<boolean>(false);
  const [activeButton, setActiveButton] = useState<string>('');
  const [departmentId, setDepartmentId] = useState<string>('');

  const searchParams = useSearchParams();

  useEffect(() => {
    store.dispatch(getCompany(false));
  }, []);

  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    if (departmentId) {
      store.dispatch(getRoles(departmentId));
    }
  }, [departmentId]);

  const company: Company = useSelector((state: State) => state.company);
  const roles: RolesData = useSelector((state: State) => state.roles);

  useEffect(() => {
    if (roles.content) {
      setActiveButton(roles.content[0].name);
    }
  }, [roles]);

  // const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  // const { error } = useQuery(['dataCompany', false], () =>
  //   getCompanyRequest(false)
  // );

  // const handleCloseSnackBar = () => {
  //   setOpenSnackBar(false);
  // };

  if (!roles) {
    return <Loading />;
  }

  return (
    <>
      <AccessSettingsSubHeader
        companyName={company.name}
        createRole={createRole}
        setCreateRole={setCreateRole}
      />
      <Stack
        direction={'column'}
        sx={{
          justifyContent: 'start',
          gap: '24px',
          padding: '0 40px',
          height: 'calc(100% - 161px)'
        }}
      >
        {' '}
        {/* {!!error && openSnackBar && (
          <CustomSnackBar
            title='Error while executing request of company'
            handleClose={handleCloseSnackBar}
          />
        )} */}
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
          {roles.content?.map((item) => (
            <TabMUIButton
              key={item.id}
              selected={activeButton === item.name}
              onClick={() => setActiveButton(item.name)}
              sx={{
                padding: '0',
                margin: '0'
              }}
            >
              <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                {item.name}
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
            //см. сюда на gap
            gap: '24px',
            alignItems: 'start',
            width: '100%',

            overflowY: 'auto',
            overflowX: 'hidden',
            justifyContent: 'start',
            '&::-webkit-scrollbar': {
              display: 'none'
            },

            height: 'calc(100% - 24px)'
          }}
        >
          <Stack
            direction={'row'}
            sx={{
              width: '100%',
              //теперь см. сюда на height
              //мега дешевое решение, я не хочу переделывать в гриды. до этого был атас
              height: 'calc(50% - 12px)',
              gap: '12px'
            }}
          >
            <DataAccessTable />
            <ComponentAccessTable />
          </Stack>
          <Stack
            flexDirection={'row'}
            sx={{
              width: '100%',
              //теперь см. сюда на height
              height: 'calc(50% - 12px)'
            }}
          >
            <StorageAccessTable />
          </Stack>
        </Stack>
      </Stack>
    </>
  );
}
