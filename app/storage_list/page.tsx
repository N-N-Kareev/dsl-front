'use client';

import { useEffect, useState, useRef } from 'react';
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

  const iframeRef = useRef<HTMLIFrameElement>(null);
  window.addEventListener('message', (e) => {
    if (e.data === 'tokens_request' && iframeRef.current) {
      const token = sessionStorage.getItem('accessToken');
      iframeRef.current!.contentWindow!.postMessage(
        {
          authToken: `Bearer ${token}`,
          departmentId: departmentId
        },
        {
          targetOrigin: '*'
        }
      );
    }
  });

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
      const token = sessionStorage.getItem('accessToken');
      iframeRef.current!.contentWindow!.postMessage(
        {
          authToken: `Bearer ${token}`,
          departmentId: departmentId
        },
        {
          targetOrigin: '*'
        }
      );
    }
  }, [departmentId]);

  const groups = useSelector((state: State) => state.groups);

  useEffect(() => {
    if (departmentId) {
      store.dispatch(getStorages(1, departmentId, filter, setLoading));
    }
  }, [departmentId, filter]);

  const storages: StoragesData = useSelector((state: State) => state.storages);

  useEffect(() => {
    setFilteredData(storages?.content);
  }, [storages?.content]);

  useEffect(() => {
    setDataPage(storages?.content);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      <iframe
        src='http://192.168.88.72:3000/storage'
        // key={departmentId}
        height={`100%`}
        width={`100%`}
        ref={iframeRef}
        frameBorder='no'
        sandbox='allow-same-origin allow-scripts allow-popups allow-forms'
      >
        <span>not iframe</span>
      </iframe>

      {/* <PageSubHeader
        pageName='Storage List'
        filter={filter}
        setFilter={setFilter}
        groups={groups}
      />
      {!loading ? (
        storages?.content?.length > 0 ? (
          <>
            <StorageListTable
              dataPage={dataPage}
              departmentId={departmentId}
            />
            <Pagination
              totalElements={storages.totalElements}
              handleChange={handleChange}
            />
          </>
        ) : (
          <NoData />
        )
      ) : null} */}
    </>
  );
}
