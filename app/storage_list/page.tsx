'use client';

import { StorageListSubHeader } from '@/src/components/AllSubHeaders/StorageListSubHeader/StorageListSubHeader';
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

export default function StorageList(): JSX.Element {
  const [filter, setFilter] = useState<string>('Deals');
  const [dataPage, setDataPage] = useState<Storage[] | null>(null);
  const [filteredData, setFilteredData] = useState<any[] | []>([]);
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
      store.dispatch(getStorages(1, departmentId));
    }
  }, [departmentId]);

  const storages: StoragesData = useSelector((state: State) => state.storages);

  useEffect(() => {
    setFilteredData(storages?.content);
  }, [storages?.content]);

  useEffect(() => {
    setDataPage(storages?.content);
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    if (departmentId) {
      store.dispatch(getStorages(value, departmentId));
      setFilteredData(storages.content);
    }
  };

  if (!storages) {
    return <Loading />;
  }

  return (
    <>
      <StorageListSubHeader
        filter={filter}
        setFilter={setFilter}
      />
      <StorageListTable dataPage={dataPage} />
      <Pagination
        totalElements={storages.totalElements}
        handleChange={handleChange}
      />
    </>
  );
}
