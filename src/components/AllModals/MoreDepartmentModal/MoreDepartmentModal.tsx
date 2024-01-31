'use client';

import { StyledBackdrop } from '@/public/style';
import { Stack } from '@mui/system';
import { Props } from './interfaces';
import { ModalItem, ModalStyled } from '../ProfileModal/style';
import { data } from './constants';
import { useEffect, useState } from 'react';
import AddDepartmentModal from '../AddDepartmentModal/AddDepartmentModal';
import { createDepartmentDraft } from '@/src/requests/createDepartmentDraft';
import { State } from '@/src/store/initialState';
import { useSelector } from 'react-redux';
import { store } from '@/src/store/store';
import { deleteDepartmentAction } from '@/src/store/actions/deleteDepartmentAction';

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
  const [deletable, setDeletable] = useState<boolean>(true);

  const handleClose = () => setOpen(false);

  const handleCloseAddDepartmentModal = () => {
    setOpenAddDepartmentModal(false);
  };

  const handleCloseEditDepartmentModal = () => {
    setOpenEditDepartmentModal(false);
  };

  const departments = useSelector((state: State) => state.departments);

  useEffect(() => {
    if (departments && departmentId) {
      const foundDepartment = departments.find(
        (department) => department.id === departmentId
      );

      if (foundDepartment) {
        setDeletable(foundDepartment.deletable);
      }
    }
  }, [departments, departmentId]);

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
            sx={
              item === 'Delete' && !deletable
                ? {
                    backgroundColor: 'grey',
                    '&:active, &:hover': {
                      backgroundColor: 'grey',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '8px',
                        height: '100%',
                        background: 'grey'
                      }
                    }
                  }
                : {}
            }
            onClick={() => {
              if (item === 'Add') {
                createDepartmentDraft(
                  setOpenAddDepartmentModal,
                  setDepartmnetDraftId
                );
              }
              if (item === 'Edit' && departmentId) {
                createDepartmentDraft(
                  setOpenEditDepartmentModal,
                  setDepartmnetDraftId,
                  departmentId
                );
              }

              if (item === 'Delete' && deletable && departmentId) {
                store.dispatch(deleteDepartmentAction(departmentId));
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
