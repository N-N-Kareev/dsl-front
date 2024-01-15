'use client';

import { CircularProgress, IconButton, Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import { SidebarElementsConstructor } from './const';
import { useSelector } from 'react-redux';

import { State } from '@/src/store/initialState';
import { Department } from '@/src/store/counter/departmentsSlice';

import {
  TypographyMontserrat400,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { MenuOpenIcon } from '@/public/icons/MenuOpen.icon';
import { SidebarElementInterface } from './interfaces';

import { SidebarSingleElement } from './SidebarSingleElement';
import { checkRole } from '@/src/requests/checkRole';

export const SidebarProcedural = ({
  barOpen,
  setBarOpen,
  pathname
}: {
  barOpen: boolean;
  setBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  pathname: string;
}): JSX.Element => {
  const departments: Department[] = useSelector(
    (state: State) => state.departments
  );

  //Sidebar elements state
  const [sidebarElementsConstructed, setSidebarElementsConstructed] = useState<
    SidebarElementInterface[]
  >(
    SidebarElementsConstructor({
      departments: departments
    })
  );
  //Sidebar element tree constructed
  useEffect(() => {
    const constructedElementTree = SidebarElementsConstructor({
      departments: departments
    });

    setSidebarElementsConstructed(constructedElementTree);
  }, [departments]);
  const [role, setRole] = useState('');

  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchUserRole = async () => {
      let data = await checkRole();
      if (data) {
        setRole(data.name);
        // setIsLoading(false);
      } else {
        if (retryCount < 2) {
          setTimeout(() => {
            setRetryCount((prev) => prev++);
            fetchUserRole();
          }, 500);
        }
      }
    };

    fetchUserRole();
  }, [retryCount]);
  return (
    <Stack
      flexDirection={'column'}
      sx={{
        width: barOpen ? '310px' : '120px',
        height: '100vh',
        borderRight: barOpen ? 'none' : '1px solid rgba(255, 255, 255, 0.15)'
      }}
    >
      <Stack
        flexDirection={'row'}
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '40.52px 5px 47.16px 30px',
          width: '271px'
        }}
      >
        <Stack
          flexDirection={barOpen ? 'row' : 'column'}
          sx={{
            justifyContent: 'center',
            alignItems: barOpen ? 'center' : 'start',
            gap: barOpen ? '15px' : '8px'
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px', color: 'white' }}>
            {'DSL'}
          </TypographyMontserrat500>
          <Stack
            flexDirection={'row'}
            sx={{
              justifyContent: 'center',
              alignItems: 'center',
              width: '67px',
              height: '19.122px',
              backgroundColor: '#4170FF'
            }}
          >
            <TypographyMontserrat400 sx={{ fontSize: '16px', color: 'black' }}>
              {'PANEL'}
            </TypographyMontserrat400>
          </Stack>
        </Stack>
        {barOpen && (
          <IconButton
            sx={{ width: '30px', height: '30px', padding: '0px' }}
            onClick={() => {
              setBarOpen(!barOpen);
            }}
            disableTouchRipple={true}
          >
            <MenuOpenIcon />
          </IconButton>
        )}
      </Stack>
      <Stack
        flexDirection={'column'}
        sx={{
          overflowX: 'hidden',
          overflowY: 'auto',
          '&::-webkit-scrollbar': {
            display: 'none'
          },
          gap: '1px'
        }}
      >
        {
          // role
          //   ?
          sidebarElementsConstructed.map(
            (sidebarElement, sidebarElementKey) => (
              <SidebarSingleElement
                role={role}
                pathname={pathname}
                key={sidebarElementKey}
                sidebarElement={sidebarElement}
                barOpen={barOpen}
                setBarOpen={setBarOpen}
              />
            )
          )
          // : // <Stack
          //   sx={{ height: '100vh' }}
          //   alignItems={'center'}
          //   justifyContent={'center'}
          // >
          //   <CircularProgress />
          // </Stack>
          // null
        }
      </Stack>
    </Stack>
  );
};
