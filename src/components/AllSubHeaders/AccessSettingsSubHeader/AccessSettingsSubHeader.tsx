import { useRouter } from 'next/navigation';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { BigLightBlueButton } from '@/src/styles/muiStyledGlobal';
import { BackMUIButton } from '@/src/styles/muiButtonStyles';
import { Stack } from '@mui/material';
import { CreateRoleModal } from '../../AllModals/CreateRoleModal/CreateRoleModal';
import { Props } from './interfaces';
import { store } from '@/src/store/store';
import { updateRoleAction } from '@/src/store/actions/updateRoleAction';
import { getUserRole } from '@/src/store/actions/getUserRole';
import { State } from '@/src/store/initialState';
import { useSelector } from 'react-redux';

export const AccessSettingsSubHeader = ({
  activeRole,
  updatedRole
}: Props): JSX.Element => {
  const userRole = useSelector((state: State) => state.userRole);
  const router = useRouter();

  return (
    <Stack
      flexDirection={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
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
      </Stack>
      <Stack
        direction={'row'}
        sx={{ gap: '15px' }}
      >
        <BackMUIButton
          onClick={() => {
            router.back();
          }}
        >
          <TypographyMontserrat500 sx={{ color: 'white', fontSize: '16px' }}>
            Back
          </TypographyMontserrat500>
        </BackMUIButton>
        <BigLightBlueButton
          disableTouchRipple={true}
          onClick={() => {
            store.dispatch(
              updateRoleAction(activeRole.id, updatedRole, userRole.id)
            );
          }}
        >
          Save
        </BigLightBlueButton>
      </Stack>
    </Stack>
  );
};
