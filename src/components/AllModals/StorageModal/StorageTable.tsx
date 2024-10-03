'use client';

import {Stack} from '@mui/material';
import {useEffect, useState} from 'react';
import {TypographyMontserrat600} from '@/src/styles/muiStyledGlobal';
import {SimpleMUIButton} from '@/src/styles/muiButtonStyles';
import {CrossIcon} from '@/public/icons/Cross.icon';
import {store} from '@/src/store/store';
import {useSelector} from 'react-redux';
import {State} from '@/src/store/initialState';
import {useSearchParams} from 'next/navigation';
import {Pagination} from "@/src/components/Pagination/Pagination";
import {NoData} from "@/src/components/NoData/NoData";
import {Loading} from "@/src/components/Loading/Loading";
import {StorageListTable} from "@/src/components/AllTables/StorageListTable/StorageListTable";
import {getStorages} from "@/src/store/actions/getStorages";
import {Storage, StoragesData} from "@/src/store/counter/storagesSlice";
import {getGroupsAction} from "@/src/store/actions/getGroupsAction";

export const StorageTable = ({
                               handleCloseModal,
                               onStorageClose
                             }: {
  handleCloseModal: () => void;
  onStorageClose: (data: Storage) => void;
}) => {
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
    if (departmentId) {
      store.dispatch(getStorages(1, departmentId, filter, setLoading));
    }
  }, [departmentId, filter]);

  const storages: StoragesData = useSelector((state: State) => state.storages);

  useEffect(() => {
    setFilteredData(storages?.content);
  }, [storages?.content]);

  useEffect(() => {
    setDataPage(storages?.content as unknown as Storage[]);
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    if (departmentId) {
      store.dispatch(getStorages(value, departmentId, filter));
      setFilteredData(storages.content);
    }
  };

  if (!storages) {
    return <Loading/>;
  }

  return (
    <div className="flex flex-col">
      <Stack
        flexDirection={'column'}
        sx={{
          width: '100%',
          justifyContent: 'space-between',
          marginBottom: '25px'
        }}
      >
        <Stack direction="row" justifyContent="space-between">
          <TypographyMontserrat600 fontSize={'16px'}>
            {'List of Storage'}
          </TypographyMontserrat600>

          <SimpleMUIButton
            isicon
            verysmall
            onClick={() => {
              handleCloseModal();
            }}
          >
            <CrossIcon/>
          </SimpleMUIButton>
        </Stack>
        <div className="flex flex-col mt-[25px]">
          {!loading ? (
            storages?.content?.length > 0 ? (
              <>
                <StorageListTable
                  dataPage={dataPage as any}
                  onStorageClose={onStorageClose}
                  departmentId={departmentId}
                />
                <Pagination
                  totalElements={storages.totalElements}
                  handleChange={handleChange}
                />
              </>
            ) : (
              <NoData/>
            )
          ) : null}
        </div>
      </Stack>
      <Stack
        flexDirection={'column'}
        sx={{width: 'calc(100vw - 340px)'}}
      >
      </Stack>
    </div>
  );
};
