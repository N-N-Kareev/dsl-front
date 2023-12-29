'use client';

import PageSubHeader from '@/src/components/AllSubHeaders/PageSubHeader/PageSubHeader';
import { useEffect, useState } from 'react';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Header } from '@/src/components/Header/Header';
import { Box } from '@mui/system';
import { Text } from './style';
import { ScriptsTable } from '@/src/components/AllTables/ScriptsTable/ScriptsTable';

import { Pagination } from '@/src/components/Pagination/Pagination';
import { Loading } from '@/src/components/Loading/Loading';
import { store } from '@/src/store/store';
import { getScripts } from '@/src/store/actions/getScripts';
import { ScriptInterface, ScriptsData } from '@/src/store/counter/scriptsSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { useQuery } from 'react-query';
import { getScriptsRequest } from '@/src/requests/getScriptsRequest';
import { CustomSnackBar } from '@/src/components/CustomSnackBar/CustomSnackBar';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';
import { useSearchParams } from 'next/navigation';

export default function Scripts(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [page, setPage] = useState(1);
  const [scriptsPageData, setScriptsPageData] = useState<
    ScriptInterface[] | null
  >(null);
  const [filter, setFilter] = useState<string>('Deals');
  const [filteredData, setFilteredData] = useState<ScriptInterface[] | []>([]);

  const [departmentId, setDepartmentId] = useState<string>('');

  const searchParams = useSearchParams();

  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    if (departmentId) {
      store.dispatch(getScripts(1, departmentId));
    }
  }, [departmentId]);

  const scriptsReduxData: ScriptsData = useSelector(
    (state: State) => state.scripts
  );

  useEffect(() => {
    setFilteredData(scriptsReduxData.content);
  }, [scriptsReduxData.content]);

  useEffect(() => {
    setScriptsPageData(scriptsReduxData.content);
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    if (departmentId) {
      setPage(value);

      store.dispatch(getScripts(value, departmentId));
      setFilteredData(scriptsReduxData.content);
    }
  };

  const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  const { error } = useQuery(['dataDashboards', page], () => {
    if (departmentId) {
      getScriptsRequest(page, departmentId);
    }
  });

  const handleCloseSnackBar = () => {
    setOpenSnackBar(false);
  };

  if (!departmentId) {
    return <Loading />;
  }

  return (
    <WrapperBox>
      {!!error && openSnackBar && (
        <CustomSnackBar
          title='Error while executing request of scripts'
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
          useDepartmentMenu
        />
        <PageSubHeader
          pageName='Scripts'
          filter={filter}
          setFilter={setFilter}
        />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'start',
            gap: '4px',
            marginLeft: '40px',
            marginTop: '-36px',
            marginBottom: '24px'
          }}
        >
          <Text>
            List of all scripts tasks. Each scripts task is dedicatet for single
            consumer.
          </Text>
          <Text>{`Updated at: ${'16:20:29'}`}</Text>
        </Box>
        <ScriptsTable scriptsPageData={scriptsPageData} />
        <Pagination
          totalElements={scriptsReduxData.totalElements}
          // filteredData={filteredData}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
