import { PlusIcon } from '@/public/icons/Plus.icon';
import { IconButton } from '@mui/material';

const HeaderAddBtn = ({
  isAvaliable,
  setOpenModal,
}: {
  isAvaliable: boolean;
  setOpenModal?: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <IconButton
      onClick={() => {
        if (setOpenModal) {
          setOpenModal(true);
        }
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
          backgroundColor: isAvaliable ? '#547FFF' : '#4441CC',
        },
        '&:active': {
          backgroundColor: isAvaliable ? '#6188FF' : '#504DE3',
        },
      }}
    >
      <PlusIcon />
    </IconButton>
  );
};

export default HeaderAddBtn;
///
