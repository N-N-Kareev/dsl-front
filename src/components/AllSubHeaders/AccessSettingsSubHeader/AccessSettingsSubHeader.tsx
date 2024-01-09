'use client';

import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { BigLightBlueButton } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';
import { CreateRoleModal } from '../../AllModals/CreateRoleModal/CreateRoleModal';

export const AccessSettingsSubHeader = ({
  createRole,
  companyName,
  setCreateRole
}: {
  companyName: string;
  createRole: boolean;
  setCreateRole: React.Dispatch<React.SetStateAction<boolean>>;
}): JSX.Element => {
  const handleCloseCreateRoleModal = () => {
    setCreateRole(false);
  };

  return (
    <Stack
      flexDirection={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
        // backgroundColor: 'violet'
      }}
    >
      <Stack
        direction={'column'}
        sx={{ gap: '4px' }}
      >
        <TypographyMontserrat500
          sx={{
            fontSize: '32px'
          }}
        >
          Access settings
        </TypographyMontserrat500>
        <Stack
          direction={'row'}
          sx={{ gap: '5px' }}
        >
          <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
            Company:
          </TypographyMontserrat500>
          <TypographyMontserrat600 sx={{ fontSize: '16px' }}>
            {companyName}
          </TypographyMontserrat600>
        </Stack>
      </Stack>
      <BigLightBlueButton
        disableTouchRipple={true}
        onClick={() => {
          setCreateRole(true);
        }}
      >
        Save
      </BigLightBlueButton>
      <CreateRoleModal
        open={createRole}
        handleClose={handleCloseCreateRoleModal}
      />
    </Stack>
  );
};
