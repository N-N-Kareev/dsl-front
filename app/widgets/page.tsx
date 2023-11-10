'use client';

import { SideBarDashboard } from '@/src/components/SideBarDashboard/SideBarDashboard';
import {
  ContentWrapper,
  TableWrapperBox,
  WrapperBox,
} from '../../src/styles/muiStyledGlobal';

import { Box } from '@mui/material';
import { HeaderDashboard } from '@/src/components/HeaderDashboard/HeaderDashboard';
import PageSubHeader from '@/src/components/PageSubHeader/PageSubHeader';
import DataTable from '@/src/components/DataTable/DataTable';
import { useState } from 'react';
import { widgetsData } from './const';

const Widgets = () => {
  const [filter, setFilter] = useState<string>('Deals');

  return (
    <WrapperBox>
      <SideBarDashboard />
      <ContentWrapper>
        <HeaderDashboard />
        <PageSubHeader
          pageName="Widgets"
          filter={filter}
          setFilter={setFilter}
        />
        <TableWrapperBox>
          <DataTable pageData={widgetsData} />
        </TableWrapperBox>
      </ContentWrapper>
    </WrapperBox>
  );
};

export default Widgets;
