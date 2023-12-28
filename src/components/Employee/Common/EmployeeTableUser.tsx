import {
  TableStyled,
  TableRowStyled,
  TableCellStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { TableContainer, TableHead, TableBody, Stack } from '@mui/material';
import { EmployeeRowUser } from './EmployeeRowUser';
import { employeerFakeUsers } from '../FakeData';
import { MediumMUIButton } from '@/src/styles/muiButtonStyles';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { InfoIcon } from '@/public/icons/Info.icon';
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
    <TableContainer sx={{ minWidth: '65%', borderRadius: '5px', pr: '14px' }}>
      <TableStyled sx={{ tableLayout: 'fixed' }}>
        <TableHead>
          <TableRowStyled sx={{ width: '100%' }}>
            <TableCellStyled
              sx={{
                height: '44px',
                pl: '34px',
                borderRadius: '6px 0 0 0'
              }}
            >
              Name
            </TableCellStyled>
            <TableCellStyled
              sx={{
                height: '44px'
              }}
            >
              Creation Date
            </TableCellStyled>
            <TableCellStyled
              sx={{
                height: '44px'
              }}
            >
              Expiration Date
            </TableCellStyled>
            <TableCellStyled
              sx={{
                height: '44px',
                borderRadius: '0 6px 0 0'
              }}
            >
              Role
            </TableCellStyled>
          </TableRowStyled>
        </TableHead>
        <TableBody>
          {users.content
            ?.filter((item) => {
              const lowerCase = item.lastName.toLowerCase();
              const search = searchValue.toLowerCase();
              return lowerCase.includes(search);
            })
            .map((item, index) => (
              <EmployeeRowUser
                key={index}
                {...item}
              />
            ))}
        </TableBody>
      </TableStyled>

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
    </TableContainer>
  );
};
