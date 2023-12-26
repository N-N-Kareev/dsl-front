'use client';

import { Box } from '@mui/material';
import { useEffect } from 'react';
import { SidebarElementsConstructor } from './const';
import { useSelector } from 'react-redux';

import { State } from '@/src/store/initialState';
import { Department } from '@/src/store/counter/departmentsSlice';

export const SidebarProcedural = () => {
  const departments: Department[] = useSelector(
    (state: State) => state.departments
  );

  useEffect(() => {
    console.log(SidebarElementsConstructor({ departments: departments }));
  }, [departments.length != 0]);

  return <Box></Box>;
};
