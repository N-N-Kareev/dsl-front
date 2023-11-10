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

const Widgets = () => {
  return (
    <WrapperBox>
      <SideBarDashboard />
      <ContentWrapper>
        <HeaderDashboard />
        <PageSubHeader pageName="Widgets" />
        <TableWrapperBox>
          <DataTable />
        </TableWrapperBox>
      </ContentWrapper>
    </WrapperBox>
  );
};

export default Widgets;
