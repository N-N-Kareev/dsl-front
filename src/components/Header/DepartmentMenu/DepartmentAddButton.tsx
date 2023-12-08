import { useEffect, useState } from 'react';
import AddDepartmentModal from '../../AllModals/AddDepartmentModal/AddDepartmentModal';
import { IconButton } from '@mui/material';
import { PlusIcon } from '@/public/icons/Plus.icon';

const DepartmentAddButton = ({ isAvaliable }: { isAvaliable: boolean }) => {
  const [openDepartmentModal, setOpenDepartmentModal] =
    useState<boolean>(false);

  const handleOpenDepartmentModal = () => {
    setOpenDepartmentModal(true);
  };

  const handleCloseDepartmentModal = () => {
    setOpenDepartmentModal(false);
  };

  //DEBUG!!!!!! TURN OFF BRO!!!!!
  // useEffect(() => {
  //   handleOpenDepartmentModal();
  // }, []);

  return (
    <>
      {openDepartmentModal && (
        <AddDepartmentModal
          openModal={true}
          handleCloseModal={handleCloseDepartmentModal}
        />
      )}
      <IconButton
        onClick={() => {
          handleOpenDepartmentModal();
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
        <PlusIcon />
      </IconButton>
    </>
  );
};

export default DepartmentAddButton;
