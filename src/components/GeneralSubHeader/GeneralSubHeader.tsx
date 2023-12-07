'use client';

import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { Box, Button, Stack } from '@mui/material';

export const GeneralSubHeader = ({
  name,
  companyName
}: {
  name: string;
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
        sx={{ alignItems: 'center', gap: '4px' }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '32px' }}>
          {`Hello, ${name}`}
        </TypographyMontserrat500>
        <Stack
          direction={'row'}
          sx={{ justifyContent: 'center', gap: '11px' }}
        >
          <Box
            sx={{
              width: '20px',
              height: '20px',
              backgroundColor: '#D9D9D9',
              borderRadius: '50px'
            }}
          />
          <TypographyMontserrat500
            sx={{
              fontSize: '16px'
            }}
          >
            {`Company: ${companyName}`}
          </TypographyMontserrat500>
        </Stack>
      </Stack>
      <Button
        sx={{
          width: '200px',
          height: '44px',
          borderRadius: '6px',
          backgroundColor: '#4170FF',
          textTransform: 'capitalize'
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '16px' }}>
          Add dashboard
        </TypographyMontserrat500>
      </Button>
    </Stack>
  );
};
////
