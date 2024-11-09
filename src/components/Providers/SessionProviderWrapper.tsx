'use client';
import { isProduction } from '@/src/helpers/isProduction';
import React, { ReactNode } from 'react';

import { SessionProvider } from 'next-auth/react';

export const SessionProviderWrapper = ({
  children
}: {
  children: ReactNode;
}) => {
  return (
    <SessionProvider
      basePath={
        isProduction() ? '/lowcode/api/auth' : undefined
      }
      refetchInterval={1600}
      refetchOnWindowFocus={true}
    >
      {children}
    </SessionProvider>
  );
};
