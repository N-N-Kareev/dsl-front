'use client';
import { getCompany } from '@/src/store/actions/getCompany';
import { store } from '@/src/store/store';
import { Box } from '@mui/material';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    if (sessionStorage.getItem('accessToken') !== null) {
      store.dispatch(getCompany(true));
    }
  }, []);

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}
    ></Box>
  );
}
