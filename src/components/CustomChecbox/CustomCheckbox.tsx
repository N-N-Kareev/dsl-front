import { DoneIcon } from '@/public/icons/Done.icon';
import { Box, IconButton } from '@mui/material';
import { useState } from 'react';
// import DoneIcon from '@mui/icons-material/Done';

export const CustomCheckbox = (): JSX.Element => {
  const [active, setActive] = useState<boolean>(false);

  return (
    <IconButton
      onClick={() => {
        setActive(!active);
      }}
      disableTouchRipple={true}
      sx={{
        width: '24px',
        height: '24px',
        backgroundColor: active ? '#4170FF' : 'transparent',
        border: active ? 'none' : '1px solid #FFFFFF26',
        borderRadius: '2px',
        padding: 0,
        '&:hover': {
          backgroundColor: active ? '#4170FF' : 'transparent'
        },
        '&:active': {
          backgroundColor: active ? '#4170FF' : 'transparent'
        }
      }}
    >
      {active && (
        <Box>
          <DoneIcon />
        </Box>
      )}
    </IconButton>
  );
};
