import { Box, Button, IconButton, Typography } from '@mui/material';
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

export { ButtonMediumRounded, TypographyMontserrat500, EditorWrapper };
