'use client';

import PageSubHeader from '@/src/components/AllSubHeaders/PageSubHeader/PageSubHeader';
import { useEffect, useState } from 'react';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Header } from '@/src/components/Header/Header';
import { Box } from '@mui/system';
import { Text } from './style';
import { ScriptsTable } from '@/src/components/AllTables/ScriptsTable/ScriptsTable';
import {
  ScriptTableRowInterface,
  data
} from '@/src/components/AllTables/ScriptsTable/constants';
import { Pagination } from '@/src/components/Pagination/Pagination';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

export default function Scripts(): JSX.Element {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [page, setPage] = useState(1);
  const [dataPage, setDataPage] = useState<ScriptTableRowInterface[] | null>(
    null
  );
  const [filter, setFilter] = useState<string>('Deals');
  const [filteredData, setFilteredData] = useState<
    ScriptTableRowInterface[] | []
  >([]);

  useEffect(() => {
    setFilteredData(data);
  }, [filter]);

  useEffect(() => {
    setDataPage(
      page === 1
        ? filteredData.slice(page, page + 9)
        : filteredData.slice(page * 10, page + 9)
    );
  }, [filteredData, page]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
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
        <ScriptsTable dataPage={dataPage} />
        <Pagination
          filteredData={filteredData}
          handleChange={handleChange}
        />
      </ContentWrapper>
    </WrapperBox>
  );
}
