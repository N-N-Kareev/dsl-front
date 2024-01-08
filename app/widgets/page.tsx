'use client';

import PageSubHeader from '@/src/components/AllSubHeaders/PageSubHeader/PageSubHeader';
import { useEffect, useState } from 'react';
import { Pagination } from '@/src/components/Pagination/Pagination';
import WidgetsTable from '@/src/components/AllTables/WidgetsTable/WidgetsTable';
import { Loading } from '@/src/components/Loading/Loading';
import { store } from '@/src/store/store';
import { getWidgetTemplates } from '@/src/store/actions/getWidgetTemplates';
import {
  WidgetTemplate,
  WidgetTemplatesData
} from '@/src/store/counter/widgetTemplatesSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { useQuery } from 'react-query';
import { getWidgetTemplatesRequest } from '@/src/requests/getWidgetTemplatesRequest';
import { CustomSnackBar } from '@/src/components/CustomSnackBar/CustomSnackBar';
import { useSearchParams } from 'next/navigation';

const Widgets = () => {
  const [filter, setFilter] = useState<string>('Deals');
  const [filteredData, setFilteredData] = useState<WidgetTemplate[] | []>([]);
  const [pageData, setPageData] = useState<WidgetTemplate[] | null>(null);
  const [page, setPage] = useState(1);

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
      store.dispatch(getWidgetTemplates(1, departmentId));
    }
  }, [departmentId]);

  const widgetTemplates: WidgetTemplatesData = useSelector(
    (state: State) => state.widgetTemplates
  );

  useEffect(() => {
    setFilteredData(widgetTemplates.content);
  }, [widgetTemplates.content]);

  useEffect(() => {
    setPageData(widgetTemplates.content);
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    if (departmentId) {
      setPage(value);

      store.dispatch(getWidgetTemplates(value, departmentId));
      setFilteredData(widgetTemplates.content);
    }
  };

  // const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  // const { error } = useQuery(['dataDashboards', page], () => {
  //   if (departmentId) {
  //     getWidgetTemplatesRequest(page, departmentId);
  //   }
  // });

  // const handleCloseSnackBar = () => {
  //   setOpenSnackBar(false);
  // };

  if (!departmentId) {
    return <Loading />;
  }

  return (
    <>
      {/* {!!error && openSnackBar && (
        <CustomSnackBar
          title='Error while executing request of widgets'
          handleClose={handleCloseSnackBar}
        />
      )} */}

      <PageSubHeader
        pageName='Widgets'
        filter={filter}
        setFilter={setFilter}
      />
      <WidgetsTable pageData={pageData} />
      <Pagination
        totalElements={widgetTemplates?.totalElements}
        handleChange={handleChange}
      />
    </>
  );
};

export default Widgets;
