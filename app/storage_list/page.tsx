'use client';

import { StorageListSubHeader } from '@/src/components/AllSubHeaders/StorageListSubHeader/StorageListSubHeader';
import { Header } from '@/src/components/Header/Header';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useEffect, useState } from 'react';
import { StorageList } from './interface';
import { storageList } from './constants';
import { Pagination } from '@/src/components/Pagination/Pagination';
import { StorageListTable } from '@/src/components/AllTables/StorageListTable/StorageListTable';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

export default function StorageList(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [filter, setFilter] = useState<string>('Deals');
  const [dataPage, setDataPage] = useState<StorageList[]>(storageList);
  const [filteredData, setFilteredData] = useState<any[] | []>([]);

  useEffect(() => {
    setFilteredData(storageList.filter((item) => item.group === filter));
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
          openSearch={false}
          setBarOpen={setBarOpen}
          useDepartmentMenu
        />
        <StorageListSubHeader
          filter={filter}
          setFilter={setFilter}
        />
        <StorageListTable dataPage={dataPage} />
        <Pagination
          totalElements={storageList.length}
          // filteredData={filteredData}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
