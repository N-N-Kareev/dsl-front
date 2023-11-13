'use client';

import { useEffect, useState } from 'react';

import { ThemeProvider } from '@mui/material';

import { Data } from './interfaces';
import { data, theme } from './constants';

import { HeaderDashboard } from '@/src/components/HeaderDashboard/HeaderDashboard';

import PageSubHeader from '@/src/components/PageSubHeader/PageSubHeader';
import {
  CenterBox,
  ContentWrapper,
  PaginationStyled,
  WrapperBox,
} from '@/src/styles/muiStyledGlobal';
import { DashboardsTable } from '@/src/components/DashboardsTable/DashboardsTable';
import { SideBar } from '@/src/components/SideBar/SideBar';

export default function ListOfDashboards(): JSX.Element {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<string>('Deals');
  const [dataPage, setDataPage] = useState<Data[] | null>(null);
  const [filteredData, setFilteredData] = useState<Data[] | []>([]);
  const [openedGridIndex, setOpenedGridIndex] = useState<number | null>(null);
  const [openedDescriptionIndex, setOpenedDescriptionIndex] = useState<
    number | null
  >(null);

  useEffect(() => {
    setFilteredData(data.filter((item) => item.group === filter));
  }, [filter]);

  useEffect(() => {
    setDataPage(
      page === 1
        ? filteredData.slice(page - 1, page + 9)
        : filteredData.slice((page - 1) * 10, page + 9),
    );
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    setDataPage(
      value === 1
        ? filteredData.slice(value - 1, value + 9)
        : filteredData.slice((value - 1) * 10, value * 10),
    );
  };

  const handleGridOpen = (index: number) => {
    setOpenedGridIndex(index);
  };

  const handleGridClose = () => {
    setOpenedGridIndex(null);
  };

  const handleDescriptionOpen = (index: number) => {
    setOpenedDescriptionIndex(index);
  };

  const handleDescriptionClose = () => {
    setOpenedDescriptionIndex(null);
  };

  return (
    <WrapperBox>
      <SideBar />
      <ContentWrapper>
        <HeaderDashboard openSearch={false} />
        <PageSubHeader
          pageName="Dashboards"
          filter={filter}
          setFilter={setFilter}
        />
        <DashboardsTable
          dataPage={dataPage}
          handleDescriptionClose={handleDescriptionClose}
          handleDescriptionOpen={handleDescriptionOpen}
          openedDescriptionIndex={openedDescriptionIndex}
          handleGridOpen={handleGridOpen}
          openedGridIndex={openedGridIndex}
          handleGridClose={handleGridClose}
        />
        <CenterBox>
          <ThemeProvider theme={theme}>
            <PaginationStyled
              count={Math.ceil(filteredData.length / 10)}
              variant="outlined"
              shape="rounded"
              onChange={handleChange}
            />
          </ThemeProvider>
        </CenterBox>
      </ContentWrapper>
    </WrapperBox>
  );
}
