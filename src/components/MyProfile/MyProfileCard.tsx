import { Pen } from '@/public/icons/Pen.icon';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { TableWrapperBox } from '@/src/styles/muiStyledGlobal';
import { Avatar, Divider, IconButton } from '@mui/material';
import { Stack } from '@mui/system';
import { EditProfileModal } from '../AllModals/EditProfileModal/EditProfileModal';
import { useState } from 'react';

export const MyProfileCard = ({ companyName }: { companyName: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <TableWrapperBox>
      <EditProfileModal
        open={open}
        handleClose={() => setOpen(false)}
      />
      <Stack
        alignItems={'center'}
        flexDirection={'row'}
        sx={{
          background: 'rgba(16, 22, 28, 0.50)',
          padding: '40px 40px 40px 91px',
          gap: '83px'
        }}
      >
        <Avatar
          alt='Remy Sharp'
          src='/static/images/avatar/1.jpg'
          sx={{ width: 180, height: 180 }}
        />
        <Stack sx={{ gap: '15px', width: '100%' }}>
          <Stack
            justifyContent={'space-between'}
            alignItems={'center'}
            direction={'row'}
          >
            <Stack
              alignItems={'center'}
              justifyContent={'space-between'}
              sx={{ width: '235px' }}
              direction={'row'}
            >
              <TypographyMontserrat600 sx={{ fontSize: '20px' }}>
                Ivan Petrov
              </TypographyMontserrat600>
              <Divider
                sx={{ width: '32px', background: 'rgba(255, 255, 255, 0.15)' }}
              />
              <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                {companyName}
              </TypographyMontserrat500>
            </Stack>

            <IconButton
              disableTouchRipple
              onClick={() => setOpen(true)}
            >
              <Pen />
            </IconButton>
          </Stack>
          <Divider sx={{ background: 'rgba(255, 255, 255, 0.15)' }} />
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Post: Administrator
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Phone number: +7 (000) 000-00-00
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            E-mail: example@mail.com
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            Role: Administrator
          </TypographyMontserrat500>
        </Stack>
      </Stack>
    </TableWrapperBox>
  );
};
