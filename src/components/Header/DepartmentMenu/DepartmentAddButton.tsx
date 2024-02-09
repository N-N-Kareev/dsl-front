'use client';

import { useEffect, useState } from 'react';
import { IconButton, Popover } from '@mui/material';
import { MoreMenuIcon } from '@/public/icons/MoreMenu.icon';
import { MoreDepartmentModal } from '../../AllModals/MoreDepartmentModal/MoreDepartmentModal';
import AddDepartmentModal from '../../AllModals/AddDepartmentModal/AddDepartmentModal';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';

const DepartmentAddButton = ({
  departmentId,
  setDepartmentId,
  isAvaliable
}: {
  departmentId: string | null;
  isAvaliable?: boolean;
  setDepartmentId: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  const [departmnetDraftId, setDepartmnetDraftId] = useState<string | null>(
    null
  );
  const [openAddDepartmentModal, setOpenAddDepartmentModal] =
    useState<boolean>(false);
  const [openEditDepartmentModal, setOpenEditDepartmentModal] =
    useState<boolean>(false);
  const [deletable, setDeletable] = useState<boolean>(true);

  const handleCloseAddDepartmentModal = () => {
    setOpenAddDepartmentModal(false);
  };

  const handleCloseEditDepartmentModal = () => {
    setOpenEditDepartmentModal(false);
  };
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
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

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;
  return (
    <>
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
      <IconButton
        onClick={handleClick}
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
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          PaperProps={{
            sx: {
              backgroundColor: 'transparent'
            }
          }}
        >
          <MoreDepartmentModal
            departments={departments}
            departmentId={departmentId}
            setOpenAddDepartmentModal={setOpenAddDepartmentModal}
            setOpenEditDepartmentModal={setOpenEditDepartmentModal}
            setDepartmnetDraftId={setDepartmnetDraftId}
            deletable={deletable}
            setDepartmentId={setDepartmentId}
          />
        </Popover>

        <MoreMenuIcon />
      </IconButton>
    </>
  );
};

export default DepartmentAddButton;
