import { Box, styled } from '@mui/material';

export const Item = styled(Box)(
  ({ filter, item }: { filter: string; item: string }) => ({
    ...(filter === item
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
            background: '#3D3AB8',
          },
          cursor: 'pointer',
        }
      : {
          display: 'flex',
          alignItems: 'center',
          height: '17px',
          padding: '11px 0px 12px 24px',
          fontFamily: 'Montserrat',
          fontSize: '14px',
          fontWeight: '500',
          color: '#FFF',
          cursor: 'pointer',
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
        }),
  }),
);
