'use client';

import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/material';

export const EmployeeHeader = ({
  companyName
}: {
  companyName: string;
}): JSX.Element => {
  return (
    <Stack
      direction={'row'}
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '42px 40px 43px 40px'
      }}
    >
      <Stack
        direction={'column'}
        alignItems={'flex-start'}
        sx={{ gap: '4px' }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '32px' }}>
          Employee
        </TypographyMontserrat500>
        <TypographyMontserrat500
          sx={{
            fontSize: '16px'
          }}
        >
          {`Company: ${companyName}`}
        </TypographyMontserrat500>
      </Stack>
    </Stack>
  );
};
