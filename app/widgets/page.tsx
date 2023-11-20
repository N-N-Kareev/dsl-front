'use client';

import { SideBar } from '@/src/components/SideBar/SideBar';
import {
  CenterBox,
  ContentWrapper,
  PaginationStyled,
  TableWrapperBox,
  WrapperBox,
} from '../../src/styles/muiStyledGlobal';

import { Box, ThemeProvider } from '@mui/material';
import { Header } from '@/src/components/Header/Header';
import PageSubHeader from '@/src/components/PageSubHeader/PageSubHeader';
import { useEffect, useState } from 'react';
import { widgetsData } from './const';
import WidgetsTable from '@/src/components/WidgetsTable/WidgetsTable';
import { Widget } from './interfaces';
import { Pagination } from '@/src/components/Pagination/Pagination';

const Widgets = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [filter, setFilter] = useState<string>('Deals');
  const [page, setPage] = useState(1);
  const [filteredData, setFilteredData] = useState<Widget[] | []>([]);
  const [pageData, setPageData] = useState<Widget[] | null>(null);

  useEffect(() => {
    setFilteredData(widgetsData.filter((item) => item.group === filter));
  }, [filter]);

  useEffect(() => {
    setPageData(
      page === 1
        ? filteredData.slice(page - 1, page + 9)
        : filteredData.slice((page - 1) * 10, page + 9),
    );
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    setPageData(
      value === 1
        ? filteredData.slice(value - 1, value + 9)
        : filteredData.slice((value - 1) * 10, value * 10),
    );
  };

  return (
    <WrapperBox>
      <SideBar openBar={openBar} setOpenBar={setOpenBar} />
      <ContentWrapper>
        <Header openSearch={true} setOpenBar={setOpenBar} />
        <PageSubHeader
          pageName="Widgets"
          filter={filter}
          setFilter={setFilter}
        />
        <WidgetsTable pageData={pageData} />
        <Pagination filteredData={filteredData} handleChange={handleChange} />
      </ContentWrapper>
    </WrapperBox>
  );
};

export default Widgets;
