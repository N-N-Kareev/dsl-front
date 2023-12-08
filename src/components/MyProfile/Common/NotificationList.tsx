import { DotIcon } from '@/public/icons/DotIcon';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { BlueLink } from '@/src/styles/muiStyledGlobal';
import { Avatar, Stack } from '@mui/material';

export const NotificationList = () => {
  return (
    <Stack
      alignItems={'center'}
      justifyContent={'space-between'}
      flexDirection={'row'}
      sx={{
        height: '80px',
        background: 'rgba(16, 22, 28, 0.50)',
        pl: '24px;',
        pr: '60px',
        mt: '4px'
      }}
    >
      <Stack
        flexDirection={'row'}
        alignItems={'center'}
      >
        <DotIcon />
        <Avatar sx={{ width: 50, height: 50, ml: '24px' }}></Avatar>
        <Stack
          flexDirection={'column'}
          sx={{ ml: '15px' }}
        >
          <BlueLink sx={{ '&:hover': { cursor: 'pointer' } }}>
            <TypographyMontserrat500
              sx={{ fontSize: '16px', color: '#4170FF' }}
            >
              Anna Smith
            </TypographyMontserrat500>
          </BlueLink>
          <TypographyMontserrat500 sx={{ fontSize: '16px', color: '#D3D6E7' }}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi
            fugit iste
          </TypographyMontserrat500>{' '}
        </Stack>
      </Stack>
      <TypographyMontserrat500 sx={{ fontSize: '16px', color: '#D3D6E7' }}>
        14.10.2023 12:45
      </TypographyMontserrat500>
    </Stack>
  );
};
