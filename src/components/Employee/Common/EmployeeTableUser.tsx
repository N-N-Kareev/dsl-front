'use client';

import {
  TableStyled,
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { TableContainer, TableHead, TableBody, Stack } from '@mui/material';
import { EmployeeRowUser } from './EmployeeRowUser';
import { MediumMUIButton } from '@/src/styles/muiButtonStyles';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { getUsers } from '@/src/store/actions/getUsers';
import { UsersData } from '@/src/store/counter/usersSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { Loading } from '../../Loading/Loading';

interface EmployeeTableProps {
  openModal: (value: boolean) => void;
  value: boolean;
  searchValue: string;
}

export const EmployeeTable = ({
  openModal,
  value,
  searchValue
}: EmployeeTableProps) => {
  const [departmentId, setDepartmentId] = useState<string>('');

  const searchParams = useSearchParams();

  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    if (departmentId) {
      store.dispatch(getUsers(departmentId));
    }
  }, [departmentId]);

  const users: UsersData = useSelector((state: State) => state.users);

  if (!users) {
    return <Loading />;
  }

  return (
    <>
      <Stack sx={{ pr: '14px', minWidth: '65%' }}>
        <TableContainer sx={{ borderRadius: '5px' }}>
          <TableStyled sx={{ borderSpacing: '0' }}>
            <TableHead>
              <TableRowStyled sx={{}}>
                <TableCellStyled
                  sx={{
                    height: '44px',
                    pl: '34px',
                    width: '25%'
                  }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: 'white' }}
                  >
                    Name
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    height: '44px',
                    width: '25%'
                  }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: 'white' }}
                  >
                    Creation Date
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    height: '44px',
                    width: '25%'
                  }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: 'white' }}
                  >
                    Expiration Date
                  </TypographyMontserrat500>
                </TableCellStyled>
                <TableCellStyled
                  sx={{
                    height: '44px',
                    width: '25%'
                  }}
                >
                  <TypographyMontserrat500
                    sx={{ fontSize: '16px', color: 'white' }}
                  >
                    Role
                  </TypographyMontserrat500>
                </TableCellStyled>
              </TableRowStyled>
            </TableHead>
          </TableStyled>
        </TableContainer>
        <TableContainer
          sx={{
            maxHeight: 'calc(100vh - 500px)',
            overflow: 'auto',

            '&::-webkit-scrollbar': {
              width: '4px'
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent'
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#D9D9D9',
              borderRadius: '8px'
            },
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(0,0,0,.1) transparent'
          }}
        >
          <TableStyled>
            <TableBody>
              {users.content
                ?.filter((item) => {
                  const lowerCase =
                    item.firstName.toLowerCase() +
                    ' ' +
                    item.lastName.toLowerCase();
                  const search = searchValue.toLowerCase();
                  return lowerCase.includes(search);
                })
                .map((userItem, key) => (
                  <EmployeeRowUser
                    key={key}
                    firstName={userItem.firstName}
                    lastName={userItem.lastName}
                    createdTimestamp={String(userItem.createdTimestamp)}
                    roleObj={{ id: userItem.roleId, name: userItem.roleName }}
                    userId={userItem.id}
                    userIterator={key}
                  />
                ))}
            </TableBody>
          </TableStyled>
        </TableContainer>{' '}
        <MediumMUIButton
          sx={{ width: '100%', height: '44px', borderRadius: '0 0 6px 6px' }}
          onClick={() => openModal(!value)}
        >
          <Stack
            direction={'row'}
            alignItems={'center'}
            gap={'8px'}
          >
            <PlusIcon />

            <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
              Add an employee
            </TypographyMontserrat500>
          </Stack>
        </MediumMUIButton>
      </Stack>
    </>
  );
};
