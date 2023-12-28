'use client';
import { ActivitiesHeader } from '@/src/components/Activities/ActivitiesHeader';
import { ActivitiesTableAll } from '@/src/components/Activities/common/ActivitiesTableAll';
import { Header } from '@/src/components/Header/Header';
import { WrapperBox, ContentWrapper } from '@/src/styles/muiStyledGlobal';
import { Stack } from '@mui/system';
import { useState, useEffect } from 'react';
import { Pagination } from '@/src/components/Pagination/Pagination';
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

  const user = useSelector((state: State) => state.user);

  useEffect(() => {
    setFilteredData(activities.content);
  }, [activities.content]);

  useEffect(() => {
    setDataPage(activities.content);
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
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
        <ActivitiesTableAll
          isAdmin={role === 'Administrator'}
          dataPage={dataPage}
        />

        <Pagination
          totalElements={activities.totalElements}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
