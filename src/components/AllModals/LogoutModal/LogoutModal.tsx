'use client';

import { Modal, Stack } from '@mui/material';
import { StyledBackdrop } from '@/public/style';
import { BackMUIButton, SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { keycloakSessionLogOut } from '../../MainLayout/MainLayoutWithAuth';
import { signOut } from 'next-auth/react';

export const LogoutModal = ({
  open,
  setOpen
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const logout = async () => {
    const logout = String(process.env.NEXT_PUBLIC_LOGOUT);
    sessionStorage.clear();
    // signOut();
    await keycloakSessionLogOut();
    window.location.href = logout;
  };
  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems={'center'}
        gap={'24px'}
        sx={{
          position: 'absolute' as 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          padding: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'linear-gradient(72deg, #0A0F18 0%, #373B44 100%)',
          borderRadius: '12px'
        }}
      >
        <Stack sx={{ width: '100%' }}>
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Log out
          </TypographyMontserrat500>
        </Stack>
        <Stack sx={{ width: '100%' }}>
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Do you really want to log out of the DSL PANEL?
          </TypographyMontserrat500>
        </Stack>
        <Stack
          alignItems={'flex-end'}
          sx={{ width: '100%' }}
        >
          <Stack
            direction={'row'}
            gap={'14px'}
          >
            <BackMUIButton
              sx={{
                width: '140px',
                height: '44px',
                textTransform: 'initial',
                borderRadius: '6px'
              }}
              onClick={() => setOpen(false)}
            >
              <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                Cancel
              </TypographyMontserrat500>
            </BackMUIButton>
            <SimpleMUIButton
              sx={{
                width: '140px',
                height: '44px',
                textTransform: 'initial',
                borderRadius: '6px'
              }}
              onClick={logout}
            >
              <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
                Log out
              </TypographyMontserrat500>
            </SimpleMUIButton>
          </Stack>
        </Stack>
      </Stack>
    </Modal>
  );
};
