'use client';

import { styled } from '@mui/system';
import { IconButton } from '@mui/material';
export const input = {
  disableunderline: 'true',
  autoComplete: 'off',
  disableUnderline: true,
  sx: {
    width: '264px',
    height: '34px',
    flexShrink: 0,
    borderRadius: '4px',
    fontFamily: 'Montserrat',
    fontSize: '13px',
    fontWeight: '500',
    color: '#FFF',
    background: 'transparent',
    '& .MuiInputBase-input::placeholder': {
      fontFamily: 'Montserrat',
      fontSize: '13px',
      fontWeight: '500',
      color: '#FFF'
    }
  }
};

export const FilterButton = styled(IconButton)(({}) => ({
  width: '34px',
  height: '34px',
  borderRadius: '4px',
  backgroundColor: '#4170FF',
  '&:hover': {
    backgroundColor: '#547FFF'
  },
  '&:active': {
    backgroundColor: '#4170FF'
  },
  '&:disabled': {
    backgroundColor: '#3D3AB8'
  },
  padding: 0
}));

export const FullScreenButton = styled(IconButton)(({}) => ({
  width: '34px',
  height: '34px',
  borderRadius: '4px',
  backgroundColor: '#727170',
  '&:hover': {
    backgroundColor: '#898887'
  },
  '&:active': {
    backgroundColor: '#959595'
  },
  padding: 0
}));
