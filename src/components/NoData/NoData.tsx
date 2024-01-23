import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';

export const NoData = (): JSX.Element => {
  return (
    <Stack
      direction={'row'}
      sx={{
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
        There is no data in the table.
      </TypographyMontserrat500>
    </Stack>
  );
};
