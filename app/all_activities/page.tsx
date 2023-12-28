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
import { getActivities } from '@/src/store/actions/getActivities';
import { Activitie, ActivitieData } from '@/src/store/counter/activitiesSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { Loading } from '@/src/components/Loading/Loading';
import { checkRole } from '@/src/requests/checkRole';

const componentList = [
  'ALL',
  'SCRIPT',
  'DOCKER_IMAGE',
  'DOCKER_CONTAINER',
  'COMPANY',
  'DEPARTMENT',
  'USER',
  'USER_INVITATION',
  'ROLE',
  'WIDGET_TEMPLATE',
  'COMPONENT',
  'WIDGET',
  'WIDGET_COMPONENT',
  'DASHBOARD',
  'EVENT',
  'STORAGE'
];

export default function AllActivities() {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [filter, setFilter] = useState<string>('ALL');
  const [dataPage, setDataPage] = useState<Activitie[]>([]);
  const [filteredData, setFilteredData] = useState<Activitie[]>([]);

  const [role, setRole] = useState<string>('');

  useEffect(() => {
    const asyncCheckRole = async () => {
      const data = await checkRole();
      if (data) {
        setRole(data.name);
      }
    };

    asyncCheckRole();
  }, []);

  useEffect(() => {
    store.dispatch(getCompany(false));
    store.dispatch(getUser());
  }, []);

  useEffect(() => {
    store.dispatch(getActivities(1, role === 'Administrator', filter));
  }, [filter]);

  const activities: ActivitieData = useSelector(
    (state: State) => state.activities
  );

  console.log(activities);

  const user = useSelector((state: State) => state.user);

  useEffect(
    () => {
      // setFilteredData(fakeDataForFilter[`${filter}`]);
      // setPage(1);

      setFilteredData(activities.content);
    },
    // [filter]
    [activities.content]
  );

  useEffect(() => {
    setDataPage(
      // page === 1
      //   ? filteredData.slice(page - 1, page + 9)
      //   : filteredData.slice((page - 1) * 10, page + 9)
      activities.content
    );
  }, [filteredData]);

  // const fakeDataForFilter: FakeDataActivities = {
  //   widgets: widgetAllFakeData,
  //   dashboard: dashboardAllFakeData,
  //   All: allFakeData,
  //   scripts: scriptAllFakeData,
  //   'Storage/Table': storageTableFakeData,
  //   'Storage/SQL': storageSqlFakeData,
  //   'Storage/Card': storageCardFakeData
  // };

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    // setPage(value);
    // setDataPage(
    //   value === 1
    //     ? filteredData.slice(value - 1, value + 9)
    //     : filteredData.slice((value - 1) * 10, value * 10)
    // );

    setPage(value);
    store.dispatch(getActivities(value, true, filter));
  };

  if (!activities) {
    <Loading />;
  }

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
            isAllActivities={role === 'Administrator'}
            name={`${user.firstName} ${user.lastName}'s`}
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
        {/* {filter === 'All' && ( */}
        <ActivitiesTableAll
          isAdmin={role === 'Administrator'}
          dataPage={dataPage}
        />
        {/* )} */}

        <Pagination
          // totalElements={scriptAllFakeData.length}
          totalElements={activities.totalElements}
          // filteredData={filteredData}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
