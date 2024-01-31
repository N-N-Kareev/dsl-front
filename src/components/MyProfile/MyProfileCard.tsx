'use client';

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
import { User } from '@/src/store/counter/userSlice';
import { store } from '@/src/store/store';
import { createUserDraftWithId } from '@/src/store/actions/createUserDraftWithId';

export const MyProfileCard = ({
  companyName,
  user,
  role
}: {
  companyName: string;
  user: User;
  role: string;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <TableWrapperBox>
      <EditProfileModal
        open={open}
        email={user.email}
        avatar={user.logoUrl}
        userRole={role}
        handleClose={() => setOpen(false)}
      />
      <Stack
        alignItems={'center'}
        flexDirection={'row'}
        sx={{
          background: 'rgba(16, 22, 28, 0.50)',
          padding: '40px 40px 40px 91px',
          gap: '83px',
          borderRadius: '6px'
        }}
      >
        <Avatar
          alt={user.firstName}
          src={user?.logoUrl}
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
              sx={{ gap: '40px' }}
              direction={'row'}
            >
              <TypographyMontserrat600 sx={{ fontSize: '20px' }}>
                {`${user.firstName} ${user.lastName}`}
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
              onClick={() => {
                store.dispatch(createUserDraftWithId(setOpen));
              }}
            >
              <Pen />
            </IconButton>
          </Stack>
          <Divider sx={{ background: 'rgba(255, 255, 255, 0.15)' }} />
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            {`Post: ${role}`}
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            {`Phone number: ${user.phone ? user.phone : '-'}`}
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            {`E-mail: ${user.email ? user.email : '-'}`}
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
            {`Role: ${role}`}
          </TypographyMontserrat500>
        </Stack>
      </Stack>
    </TableWrapperBox>
  );
};
