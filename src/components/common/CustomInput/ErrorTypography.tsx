import { TypographyMontserrat600 } from '@/src/styles/muiStyledGlobal';
import { ReactNode } from 'react';

interface ErrorTypography {
  children: ReactNode;
}
export const ErrorTypography = ({ children }: ErrorTypography) => {
  return (
    <TypographyMontserrat600
      sx={{
        fontSize: '12px',
        color: '#BA584F',
        position: 'absolute',
        bottom: '-23px',
        left: 0
      }}
    >
      {children}
    </TypographyMontserrat600>
  );
};
