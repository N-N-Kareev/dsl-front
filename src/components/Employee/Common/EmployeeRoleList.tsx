'use client';

import { MediumMUIButton } from '@/src/styles/muiButtonStyles';
import {
  TableRowStyled,
  TableCellStyled,
  TableStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { TableContainer, TableHead, TableBody, Stack } from '@mui/material';
import { EmployeeRoleRow } from './EmployeeRoleRow';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { getRoles } from '@/src/store/actions/getRoles';
import { RolesData } from '@/src/store/counter/rolesSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { Loading } from '../../Loading/Loading';

interface EmployeeRowProps {
  openModal: (value: boolean) => void;
  value: boolean;
}

export const EmployeeRoleList = ({ openModal, value }: EmployeeRowProps) => {
  // const [departmentId, setDepartmentId] = useState<string>('');

  // const searchParams = useSearchParams();

  // useEffect(() => {
  //   const department = searchParams.get('departmentId');
  //   if (department) {
  //     setDepartmentId(department);
  //   }
  // }, [searchParams]);

  // useEffect(() => {
  //   if (departmentId) {
  //     store.dispatch(getRoles(departmentId));
  //   }
  // }, [departmentId]);

  const roles: RolesData = useSelector((state: State) => state.roles);

  // console.log(roles);

  if (!roles) {
    return <Loading />;
  }

  return (
    <Stack
      sx={{
        minWidth: '35%'
      }}
    >
      <TableContainer>
        <TableStyled
          sx={{
            tableLayout: 'fixed',
            borderRadius: '6px 6px 0px 0px',
            borderSpacing: '0'
          }}
        >
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                sx={{
                  height: '44px',
                  pl: '34px',
                  borderRadius: '6px 6px 0 0'
                }}
              >
                List of roles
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
        <TableStyled
          sx={{
            tableLayout: 'fixed',
            borderRadius: '6px 6px 0px 0px'
          }}
        >
          <TableBody>
            {roles.content?.map((item) => (
              <EmployeeRoleRow
                key={item.id}
                role={item.name}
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
            Add a role
          </TypographyMontserrat500>
        </Stack>
      </MediumMUIButton>
    </Stack>
  );
};
