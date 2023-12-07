import { Box, Typography, styled } from '@mui/material';

export const ContainerData = styled(Box)(({}) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '10px',
}));

export const Title = styled(Typography)(({}) => ({
  fontFamily: 'Montserrat',
  fontSize: '16px',
  fontWeight: '600',
  color: '#FFF',
}));
