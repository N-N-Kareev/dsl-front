'use client';

import { CreateEmployeeModal } from '@/src/components/AllModals/CreateEmployeeModal/CreateEmployeeModal';
import { CreateRoleModal } from '@/src/components/AllModals/CreateRoleModal/CreateRoleModal';
import { WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Button } from '@mui/material';
import { useState } from 'react';

export default function Test(): JSX.Element {
  const [createRole, setCreateRole] = useState<boolean>(false);
  const [createEmployee, setCreateEmployee] = useState<boolean>(false);

  const handleCloseCreateRoleModal = () => {
    setCreateRole(false);
  };

  const handleCloseCreateEmployeeModal = () => {
    setCreateEmployee(false);
  };

  return (
    <WrapperBox>
      <Button
        onClick={() => {
          setCreateRole(true);
        }}
      >
        new role
      </Button>
      <Button
        onClick={() => {
          setCreateEmployee(true);
        }}
      >
        new employee
      </Button>
      <CreateRoleModal
        open={createRole}
        handleClose={handleCloseCreateRoleModal}
      />
      <CreateEmployeeModal
        open={createEmployee}
        handleClose={handleCloseCreateEmployeeModal}
      />
    </WrapperBox>
  );
}
