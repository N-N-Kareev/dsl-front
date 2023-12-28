'use client';
import { ActivitiesHeader } from '@/src/components/Activities/ActivitiesHeader';
import { ActivitiesTableAll } from '@/src/components/Activities/common/ActivitiesTableAll';
import { ActivitiesTablePages } from '@/src/components/Activities/common/ActivtiesTablePages';
import { allFakeData } from '@/src/components/Activities/fakeData';
import { ActionTable } from '@/src/components/AllTables/ActionTable/ActionTable';
import { Header } from '@/src/components/Header/Header';
import { WrapperBox, ContentWrapper } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';
import { useState, useEffect } from 'react';
import { FakeDataActivities } from '../my_profile/activities/interaface';
import { Pagination } from '@/src/components/Pagination/Pagination';
import {
  dashboardAllFakeData,
  scriptAllFakeData,
  storageCardFakeData,
  storageSqlFakeData,
  storageTableFakeData,
  widgetAllFakeData
} from './fakeData';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';
import { store } from '@/src/store/store';
import { getCompany } from '@/src/store/actions/getCompany';
import { getUser } from '@/src/store/actions/getUser';
const componentList = [
  'All',
  'widgets',
  'dashboard',
  'scripts',
  'Storage/Table',
  'Storage/SQL',
  'Storage/Card'
];
export default function AllActivities() {
  const fakeDataForFilter: FakeDataActivities = {
    widgets: widgetAllFakeData,
    dashboard: dashboardAllFakeData,
    All: allFakeData,
    scripts: scriptAllFakeData,
    'Storage/Table': storageTableFakeData,
    'Storage/SQL': storageSqlFakeData,
    'Storage/Card': storageCardFakeData
  };
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [filter, setFilter] = useState<string>('All');
  const [dataPage, setDataPage] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);

  useEffect(() => {
    store.dispatch(getCompany(false));
    store.dispatch(getUser());
  }, []);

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
            isAllActivities
            name='Ivan Petrov'
            filter={filter}
            setFilter={setFilter}
            componentList={componentList}
          />
        </Stack>
        {filter === 'pages' && <ActivitiesTablePages dataPage={dataPage} />}
        {[
          'widgets',
          'dashboard',
          'scripts',
          'Storage/Table',
          'Storage/SQL',
          'Storage/Card'
        ].includes(filter) && (
          <ActionTable
            // seeEmployee
            isAllActivities
            dataPage={dataPage}
          />
        )}
        {filter === 'All' && <ActivitiesTableAll dataPage={dataPage} />}

        <Pagination
          totalElements={scriptAllFakeData.length}
          // filteredData={filteredData}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
