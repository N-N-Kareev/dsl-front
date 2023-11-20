import { Box, Button, IconButton, MenuItem, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const TypographyMontserrat500 = styled(Typography)(({}) => ({
  color: '#FFFFFF',
  fontFamily: 'Montserrat',
  fontStyle: 'normal',
  fontWeight: '500',
}));

const ButtonMediumRounded = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'primary',
})<{ primary?: boolean }>(({ primary }) => ({
  backgroundColor: primary === true ? '#4170FF' : '#727170',
  width: '140px',
  height: '44px',
  borderRadius: '6px',
  textTransform: 'capitalize',
  '&:hover': {
    backgroundColor: primary === true ? '#547FFF' : '#7d7c7b',
  },
  '&:active': {
    backgroundColor: primary ? '#6188FF' : '#878685',
  },
}));

const EditorWrapper = styled(Box)(({}) => ({
  backgroundColor: 'red',
  margin: '40px',
}));

const OptionsMenuItem = styled(MenuItem)(({}) => ({
  justifyContent: 'start',
  alignItems: 'center',
  gap: '14px',
  padding: '8px 16px',
  height: '40px',
  '&:hover': {
    background: '#2A2B6B',
    backdropFilter: 'blur(2px)',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '8px',
      height: '100%',
      background: '#3D3AB8',
    },
  },
  '&:active': {
    background: '#2A2B6B',
    backdropFilter: 'blur(2px)',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '8px',
      height: '100%',
      background: '#3D3AB8',
    },
  },
}));

export {
  ButtonMediumRounded,
  TypographyMontserrat500,
  EditorWrapper,
  OptionsMenuItem,
};
