import { ArrowUpIcon } from '@/public/icons/ArrowUp.icon';
import { FilterIcon } from '@/public/icons/Filter.icon';
import { Button, Icon, IconButton } from '@mui/material';

const HeaderFilterBtn = ({
  isAvaliable,
  onClick,
}: {
  isAvaliable: boolean;
  onClick: () => void;
}) => {
  return (
    <IconButton
      onClick={onClick}
      disableTouchRipple
      sx={{
        width: '80px',
        height: '44px',
        borderRadius: '4px',
        backgroundColor: isAvaliable ? '#4170FF' : '#3D3AB8',
        '&:hover': {
          backgroundColor: isAvaliable ? '#547FFF' : '#4441CC',
        },
        '&:active': {
          backgroundColor: isAvaliable ? '#6188FF' : '#504DE3',
        },
        gap: '8px',
      }}
    >
      <FilterIcon />
      <ArrowUpIcon />
    </IconButton>
  );
};

export default HeaderFilterBtn;
