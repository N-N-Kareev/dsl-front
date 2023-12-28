'use client';

import { useEffect, useState } from 'react';

import PageSubHeader from '@/src/components/AllSubHeaders/PageSubHeader/PageSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Header } from '@/src/components/Header/Header';
import { Pagination } from '@/src/components/Pagination/Pagination';
import { DashboardsTable } from '@/src/components/AllTables/DashboardsTable/DashboardsTable';
import { store } from '@/src/store/store';
import { getDashboards } from '@/src/store/actions/getDashboards';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { Dashboard, DashboardsData } from '@/src/store/counter/dashboardsSlice';
import { useQuery } from 'react-query';
import { getDashboardsRequest } from '@/src/requests/getDashboardsRequest';
import { CustomSnackBar } from '@/src/components/CustomSnackBar/CustomSnackBar';
import { Loading } from '@/src/components/Loading/Loading';
import { DashboardRowInterface } from './interfaces';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

export default function ListOfDashboards(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<string>('Deals');
  const [dataPage, setDataPage] = useState<Dashboard[] | null>(null);
  const [filteredData, setFilteredData] = useState<any[] | []>([]);

  const [department, setDepartment] = useState<string>('');

  useEffect(() => {
    const departmentId = sessionStorage.getItem('departmentId');
    if (departmentId) {
      setDepartment(departmentId);
    }
  }, []);

  useEffect(() => {
    store.dispatch(getDashboards(1));
  }, []);

  const dashboards: DashboardsData = useSelector(
    (state: State) => state.dashboards
  );

  useEffect(() => {
    setFilteredData(dashboards.content);
  }, [dashboards.content]);

  useEffect(() => {
    setDataPage(dashboards.content);
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);

    store.dispatch(getDashboards(value));
    setFilteredData(dashboards.content);
  };

  const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  const { error } = useQuery(['dataDashboards', page], () =>
    getDashboardsRequest(page)
  );

  const handleCloseSnackBar = () => {
    setOpenSnackBar(false);
  };

  if (!department) {
    return <Loading />;
  }

  return (
    <WrapperBox>
      {!!error && openSnackBar && (
        <CustomSnackBar
          title='Error while executing request of dashboards'
          handleClose={handleCloseSnackBar}
        />
      )}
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
          totalElements={dashboards.totalElements}
          // filteredData={filteredData}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
