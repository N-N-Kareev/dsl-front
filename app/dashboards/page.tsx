'use client';

import { useEffect, useState } from 'react';

import { dashboardsFakeData } from './constants';

import PageSubHeader from '@/src/components/AllSubHeaders/PageSubHeader/PageSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Header } from '@/src/components/Header/Header';
import { Pagination } from '@/src/components/Pagination/Pagination';
import { DashboardsTable } from '@/src/components/AllTables/DashboardsTable/DashboardsTable';
import { DashboardRowInterface } from './interfaces';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

export default function ListOfDashboards(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<string>('Deals');
  const [dataPage, setDataPage] = useState<DashboardRowInterface[] | null>(
    null
  );
  const [filteredData, setFilteredData] = useState<any[] | []>([]);

  useEffect(() => {
    setFilteredData(dashboardsFakeData.filter((item) => item.group === filter));
  }, [filter]);

  useEffect(() => {
    setDataPage(
      page === 1
        ? filteredData.slice(page - 1, page + 9)
        : filteredData.slice((page - 1) * 10, page + 9)
    );
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    setDataPage(
      value === 1
        ? filteredData.slice(value - 1, value + 9)
        : filteredData.slice((value - 1) * 10, value * 10)
    );
  };

  return (
    <WrapperBox>
      <SidebarProcedural
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper>
        <Header
          openSearch={false}
          setBarOpen={setBarOpen}
          useDepartmentMenu={true}
          addDepartmentButton
        />
        <PageSubHeader
          pageName='Dashboards'
          filter={filter}
          setFilter={setFilter}
        />
        <DashboardsTable dataPage={dataPage} />
        <Pagination
          filteredData={filteredData}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
