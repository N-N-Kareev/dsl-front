import { Box, IconButton, Typography, styled } from '@mui/material';

export const IconButtonStyled = styled(IconButton)(({}) => ({
  width: '30px',
  height: '30px',
  padding: '0px',
}));

export const ClosedLink = styled(Box)(({}) => ({
  display: 'flex',
  justifyContent: 'const',
  alignItems: 'center',
  height: '34px',
  gap: '13px',
  paddingLeft: '40px',
}));

export const Title = styled(Typography)(({}) => ({
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: '400',
  color: '#FFF',
}));
