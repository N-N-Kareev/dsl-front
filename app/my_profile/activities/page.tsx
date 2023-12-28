'use client';
import { ActivitiesHeader } from '@/src/components/Activities/ActivitiesHeader';
import { Header } from '@/src/components/Header/Header';
import { WrapperBox, ContentWrapper } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';
import { useEffect, useState } from 'react';
import { dataTable } from '../../dashboard_action/constants';
import { Pagination } from '@/src/components/Pagination/Pagination';
import { ActionTable } from '@/src/components/AllTables/ActionTable/ActionTable';
import {
  allFakeData,
  pagesFakeData,
  scriptFakeData,
  storageFakeData,
  widgetFakeData
} from '@/src/components/Activities/fakeData';
import { FakeDataActivities } from './interaface';
import { ActivitiesTablePages } from '@/src/components/Activities/common/ActivtiesTablePages';
import { ActivitiesTableAll } from '@/src/components/Activities/common/ActivitiesTableAll';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

const componentList = [
  'All',
  'widgets',
  'dashboard',
  'pages',
  'scripts',
  'storage'
];
export default function Activities(): JSX.Element {
  const fakeDataForFilter: FakeDataActivities = {
    widgets: widgetFakeData,
    dashboard: dataTable,
    All: allFakeData,
    pages: pagesFakeData,
    scripts: scriptFakeData,
    storage: storageFakeData
  };
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [filter, setFilter] = useState<string>('All');
  const [dataPage, setDataPage] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  useEffect(() => {
    setFilteredData(fakeDataForFilter[`${filter}`]);
    setPage(1);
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
          openSearch={true}
          setBarOpen={setBarOpen}
        />
        <Stack sx={{ p: '40px 40px 24px 40px' }}>
          <ActivitiesHeader
            name='Ivan Petrov'
            filter={filter}
            setFilter={setFilter}
            componentList={componentList}
          />
        </Stack>
        {filter === 'pages' && <ActivitiesTablePages dataPage={dataPage} />}
        {['widgets', 'dashboard', 'scripts', 'storage'].includes(filter) && (
          <ActionTable dataPage={dataPage} />
        )}
        {filter === 'All' && (
          <ActivitiesTableAll
            isAdmin={true}
            dataPage={dataPage}
          />
        )}

        <Pagination
          totalElements={filteredData.length}
          // filteredData={filteredData}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
