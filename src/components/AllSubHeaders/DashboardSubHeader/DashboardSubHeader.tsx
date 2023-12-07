import {
  BigBlueButton,
  BigGreyButton,
  BigLightBlueButton,
  BlueButton
} from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';

export const DashboardSubHeader = () => {
  return (
    <Stack
      direction={'row'}
      sx={{ justifyContent: 'end', padding: '42px 40px 24px 40px' }}
    >
      <Stack
        direction={'row'}
        sx={{ gap: '14px' }}
      >
        <BigBlueButton disableTouchRipple={true}>Remove</BigBlueButton>
        <BigGreyButton disableTouchRipple={true}>Back</BigGreyButton>
        <BigLightBlueButton disableTouchRipple={true}>Save</BigLightBlueButton>
      </Stack>
    </Stack>
  );
};
