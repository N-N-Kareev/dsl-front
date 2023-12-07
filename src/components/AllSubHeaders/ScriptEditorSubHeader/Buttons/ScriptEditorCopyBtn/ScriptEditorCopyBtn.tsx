import CopyIcon from '@/public/icons/scriptEditor/Copy.icon';
import { IconButton } from '@mui/material';

const ScriptEditorCopyBtn = ({ isAvaliable }: { isAvaliable: boolean }) => {
  return (
    <IconButton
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
      <CopyIcon />
    </IconButton>
  );
};

export default ScriptEditorCopyBtn;
