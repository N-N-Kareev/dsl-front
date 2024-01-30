'use client';

import { StyledBackdrop } from '@/public/style';
import { Stack } from '@mui/system';
import { Props } from './interfaces';
import { ModalItem, ModalStyled } from '../ProfileModal/style';
import { data } from './constants';
import { useState } from 'react';
import AddDepartmentModal from '../AddDepartmentModal/AddDepartmentModal';
import { createDepartmentDraft } from '@/src/requests/createDepartmentDraft';

export const MoreDepartmentModal = ({
  open,
  setOpen,
  departmentId
}: Props): JSX.Element => {
  const [departmnetDraftId, setDepartmnetDraftId] = useState<string | null>(
    null
  );
  const [openAddDepartmentModal, setOpenAddDepartmentModal] =
    useState<boolean>(false);
  const [openEditDepartmentModal, setOpenEditDepartmentModal] =
    useState<boolean>(false);

  const handleClose = () => setOpen(false);

  const handleCloseAddDepartmentModal = () => {
    setOpenAddDepartmentModal(false);
  };

  const handleCloseEditDepartmentModal = () => {
    setOpenEditDepartmentModal(false);
  };

  return (
    <ModalStyled
      open={open}
      sx={{
        left: '70.5vw'
      }}
      onClose={handleClose}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        sx={{
          padding: '12px 6px',
          backgroundColor: 'rgba(16, 22, 28)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '10px'
        }}
      >
        <AddDepartmentModal
          title='Create a new department'
          openModal={openAddDepartmentModal}
          departmnetDraftId={departmnetDraftId}
          handleCloseModal={handleCloseAddDepartmentModal}
        />
        {departmentId && (
          <AddDepartmentModal
            title='Edit department'
            departmentId={departmentId}
            openModal={openEditDepartmentModal}
            departmnetDraftId={departmnetDraftId}
            handleCloseModal={handleCloseEditDepartmentModal}
          />
        )}
        {data.map((item, index) => (
          <ModalItem
            key={index}
            index={index}
            onClick={() => {
              if (item === 'Add') {
                // setOpenAddDepartmentModal(true);
                createDepartmentDraft(
                  setOpenAddDepartmentModal,
                  setDepartmnetDraftId
                );
              }

              if (item === 'Edit' && departmentId) {
                // setOpenEditDepartmentModal(true);
                createDepartmentDraft(
                  setOpenEditDepartmentModal,
                  setDepartmnetDraftId,
                  departmentId
                );
              }
            }}
          >
            {item}
          </ModalItem>
        ))}
      </Stack>
    </ModalStyled>
  );
};
