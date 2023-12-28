'use client';

import { DefinitionsTable } from '@/src/components/AllTables/DefinitionsTable/DefinitionsTable';
import { Header } from '@/src/components/Header/Header';
import PageSubHeader from '@/src/components/PageSubHeader/PageSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useEffect, useState } from 'react';
import { Definitions } from './interfaces';
import { definitions } from './constants';
import { Pagination } from '@/src/components/Pagination/Pagination';
import { DefinitionsModal } from '@/src/components/AllModals/DefinitionsModal/DefinitionsModal';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

export default function DefinitionsPage(): JSX.Element {
  const [page, setPage] = useState<number>(1);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [filter, setFilter] = useState<string>('Deals');
  const [dataPage, setDataPage] = useState<Definitions[]>(definitions);
  const [filteredData, setFilteredData] = useState<any[] | []>([]);

  useEffect(() => {
    setFilteredData(definitions);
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

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  return (
    <WrapperBox>
      <DefinitionsModal
        open={openModal}
        closeModal={handleCloseModal}
      />
      <SidebarProcedural
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper>
        <Header
          openSearch={false}
          setBarOpen={setBarOpen}
        />
        <PageSubHeader
          pageName='Definitions'
          filter={filter}
          setFilter={setFilter}
          setOpenModal={setOpenModal}
        />
        <DefinitionsTable dataPage={dataPage} />
        <Pagination
          totalElements={definitions.length}
          // filteredData={filteredData}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
