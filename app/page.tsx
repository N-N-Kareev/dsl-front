'use client';
import { getCompany } from '@/src/store/actions/getCompany';
import { store } from '@/src/store/store';
import { Box } from '@mui/material';
import { redirect } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    redirect('/general');
  }, []);

  return <></>;
}
