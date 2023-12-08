import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';

export const ViewingDashboardSubHeader = ({
  pageName
}: {
  pageName: string;
}): JSX.Element => {
  return (
    <Stack
      direction={'row'}
      sx={{
        justifyContent: 'start',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <TypographyMontserrat500
        sx={{
          fontSize: '32px'
        }}
      >
        {pageName}
      </TypographyMontserrat500>
    </Stack>
  );
};
