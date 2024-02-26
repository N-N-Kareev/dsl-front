import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { BigLightBlueButton } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';
import { CreateRoleModal } from '../../AllModals/CreateRoleModal/CreateRoleModal';
import { Props } from './interfaces';
import { store } from '@/src/store/store';
import { updateRoleAction } from '@/src/store/actions/updateRoleAction';
import { getUserRole } from '@/src/store/actions/getUserRole';
import { State } from '@/src/store/initialState';
import { useSelector } from 'react-redux';

export const AccessSettingsSubHeader = ({
  companyName,
  activeRole,
  updatedRole
}: Props): JSX.Element => {
  const userRole = useSelector((state: State) => state.userRole);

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
          store.dispatch(
            updateRoleAction(activeRole.id, updatedRole, userRole.id)
          );
        }}
      >
        Save
      </BigLightBlueButton>
    </Stack>
  );
};
