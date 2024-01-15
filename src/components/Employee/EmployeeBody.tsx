'use client';

import { Stack } from '@mui/system';
import { EmployeeTable } from './Common/EmployeeTableUser';
import { EmployeeRoleList } from './Common/EmployeeRoleList';
import { useState } from 'react';
import { CreateEmployeeModal } from '../AllModals/CreateEmployeeModal/CreateEmployeeModal';
import { CreateRoleModal } from '../AllModals/CreateRoleModal/CreateRoleModal';

interface SearchValue {
  searchValue: string;
}

export const EmployeeBody = ({ searchValue }: SearchValue) => {
  const [createRole, setCreateRole] = useState(false);
  const [createEmployee, setCreateEmployee] = useState(false);

  const handleCloseCreateRoleModal = () => {
    setCreateRole(false);
  };

  const handleCloseCreateEmployeeModal = () => {
    setCreateEmployee(false);
  };
  return (
    <Stack
      direction={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '42px 40px 43px 40px'
      }}
    >
      <CreateRoleModal
        open={createRole}
        handleClose={handleCloseCreateRoleModal}
      />
      <CreateEmployeeModal
        open={createEmployee}
        handleClose={handleCloseCreateEmployeeModal}
      />
      <EmployeeTable
        searchValue={searchValue}
        value={createEmployee}
        openModal={setCreateEmployee}
      />
      <EmployeeRoleList
        value={createRole}
        openModal={setCreateRole}
      />
    </Stack>
  );
};
