import { Box, Modal, styled } from '@mui/material';
import { ModalItemProps } from './interfaces';

export const ModalStyled = styled(Modal)(({}) => ({
  width: '150px',
  position: 'fixed',
  top: '6.5vh',
  left: '90vw'
}));

export const ModalItem = styled(Box)(({ index }: ModalItemProps) =>
  index === 0
    ? {
        display: 'flex',
        alignItems: 'center',
        height: '17px',
        padding: '11px 0px 12px 24px',
        fontFamily: 'Montserrat',
        fontSize: '14px',
        fontWeight: '500',
        color: '#FFF',
        background: '#2A2B6B',
        backdropFilter: 'blur(2px)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '8px',
          height: '100%',
          background: '#3D3AB8'
        }
      }
    : {
        display: 'flex',
        alignItens: 'center',
        height: '17px',
        padding: '11px 0px 12px 24px',
        fontFamily: 'Montserrat',
        fontSize: '14px',
        fontWeight: '500',
        color: '#FFF',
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
            background: '#3D3AB8'
          }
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
            background: '#3D3AB8'
          }
        }
      }
);

export const ModalItemWorking = styled(Box)(
  ({ selected }: { selected: boolean }) =>
    selected
      ? {
          display: 'flex',
          alignItens: 'center',
          // height: '17px',
          padding: '11px 0px 12px 24px',
          fontFamily: 'Montserrat',
          fontSize: '14px',
          fontWeight: '500',
          color: '#FFF',
          background: '#2A2B6B',
          backdropFilter: 'blur(2px)',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '8px',
            height: '100%',
            background: '#3D3AB8'
          }
        }
      : {
          display: 'flex',
          alignItens: 'center',
          // height: '17px',
          padding: '11px 0px 12px 24px',
          fontFamily: 'Montserrat',
          fontSize: '14px',
          fontWeight: '500',
          color: '#FFF',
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
              background: '#3D3AB8'
            }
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
              background: '#3D3AB8'
            }
          }
        }
);
