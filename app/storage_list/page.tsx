'use client';

import { useEffect, useState } from 'react';
import { Pagination } from '@/src/components/Pagination/Pagination';
import { StorageListTable } from '@/src/components/AllTables/StorageListTable/StorageListTable';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { getStorages } from '@/src/store/actions/getStorages';
import { Storage, StoragesData } from '@/src/store/counter/storagesSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { Loading } from '@/src/components/Loading/Loading';
import { getGroupsAction } from '@/src/store/actions/getGroupsAction';
import PageSubHeader from '@/src/components/AllSubHeaders/PageSubHeader/PageSubHeader';
import { NoData } from '@/src/components/NoData/NoData';

export default function StorageList(): JSX.Element {
  const [filter, setFilter] = useState<string>('');
  const [dataPage, setDataPage] = useState<Storage[] | null>(null);
  const [filteredData, setFilteredData] = useState<any[] | []>([]);
  const [departmentId, setDepartmentId] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const searchParams = useSearchParams();

  useEffect(() => {
    const department = searchParams.get('departmentId');
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    if (departmentId) {
      store.dispatch(getGroupsAction(departmentId, 'STORAGE'));
    }
  }, [departmentId]);

  const groups = useSelector((state: State) => state.groups);

  useEffect(() => {
    if (groups?.content?.length > 0) {
      setFilter(groups?.content[0]?.id);
    } else {
      if (departmentId && setLoading) {
        store.dispatch(getStorages(1, departmentId, '', setLoading));
      }
    }
  }, [groups, departmentId]);

  useEffect(() => {
    if (departmentId && filter) {
      store.dispatch(getStorages(1, departmentId, filter, setLoading));
    }
  }, [departmentId, filter]);

  const storages: StoragesData = useSelector((state: State) => state.storages);

  useEffect(() => {
    setFilteredData(storages?.content);
  }, [storages?.content]);

  useEffect(() => {
    setDataPage(storages?.content);
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    if (departmentId) {
      store.dispatch(getStorages(value, departmentId, filter));
      setFilteredData(storages.content);
    }
  };

  if (!storages) {
    return <Loading />;
  }

  return (
    <>
      <PageSubHeader
        pageName='Storage List'
        filter={filter}
        setFilter={setFilter}
        groups={groups}
      />
      {!loading ? (
        storages?.content?.length > 0 ? (
          <>
            <StorageListTable dataPage={dataPage} />
            <Pagination
              totalElements={storages.totalElements}
              handleChange={handleChange}
            />
          </>
        ) : (
          <NoData />
        )
      ) : null}
    </>
  );
}
