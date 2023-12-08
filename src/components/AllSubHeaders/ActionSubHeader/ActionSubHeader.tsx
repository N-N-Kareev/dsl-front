import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { Stack } from '@mui/material';

export const ActionSubHeader = ({
  name,
  type
}: {
  name: string;
  type: string;
}): JSX.Element => {
  return (
    <Stack
      direction={'row'}
      sx={{ justifyContent: 'start', padding: '42px 40px 24px 40px' }}
    >
      <Stack direction={'column'}>
        <TypographyMontserrat500 sx={{ fontSize: '32px' }}>
          {`${name}'s Actions`}
        </TypographyMontserrat500>
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          {`${type} Actions`}
        </TypographyMontserrat500>
      </Stack>
    </Stack>
  );
};
