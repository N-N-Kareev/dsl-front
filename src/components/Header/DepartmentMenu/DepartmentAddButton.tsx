'use client';

import { useState } from 'react';
import AddDepartmentModal from '../../AllModals/AddDepartmentModal/AddDepartmentModal';
import { IconButton } from '@mui/material';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { createDepartmentDraft } from '@/src/requests/createDepartmentDraft';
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
  const [departmnetDraftId, setDepartmentDraftId] = useState<string | null>(
    null
  );

  const handleCloseDepartmentModal = () => {
    setOpenDepartmentModal(false);
  };

  return (
    <>
      {/* <AddDepartmentModal
        openModal={openDepartmentModal}
        departmnetDraftId={departmnetDraftId}
        handleCloseModal={handleCloseDepartmentModal}
      /> */}
      <MoreDepartmentModal
        departmentId={departmentId}
        open={openDepartmentModal}
        setOpen={setOpenDepartmentModal}
      />
      <IconButton
        onClick={async () => {
          // createDepartmentDraft(setOpenDepartmentModal, setDepartmentDraftId);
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
        {/* <PlusIcon /> */}
        <MoreMenuIcon />
      </IconButton>
    </>
  );
};

export default DepartmentAddButton;
