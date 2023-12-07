import { IconButton } from '@mui/material';
import React from 'react';
import { PlusIcon } from '../../../../../public/icons/Plus.icon';

const HeaderAddBtn = ({ isAvaliable }: { isAvaliable: boolean }) => {
  return (
    <IconButton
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
