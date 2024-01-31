'use client';

import { useState } from 'react';
import { IconButton } from '@mui/material';
import { MoreMenuIcon } from '@/public/icons/MoreMenu.icon';
import { MoreDepartmentModal } from '../../AllModals/MoreDepartmentModal/MoreDepartmentModal';

const DepartmentAddButton = ({
  departmentId,
  isAvaliable
}: {
  departmentId: string | null;
  isAvaliable?: boolean;
}) => {
  const [openDepartmentModal, setOpenDepartmentModal] =
    useState<boolean>(false);

  return (
    <>
      <MoreDepartmentModal
        departmentId={departmentId}
        open={openDepartmentModal}
        setOpen={setOpenDepartmentModal}
      />
      <IconButton
        onClick={async () => {
          setOpenDepartmentModal(true);
        }}
        disableTouchRipple={true}
        sx={{
          width: '44px',
          height: '44px',
          justifyContent: 'content',
          alignItems: 'center',
          borderRadius: '4px',
          backgroundColor: isAvaliable ? '#4170FF' : '#3D3AB8',
          '&:hover': {
            backgroundColor: isAvaliable ? '#547FFF' : '#4441CC'
          },
          '&:active': {
            backgroundColor: isAvaliable ? '#6188FF' : '#504DE3'
          }
        }}
      >
        <MoreMenuIcon />
      </IconButton>
    </>
  );
};

export default DepartmentAddButton;
