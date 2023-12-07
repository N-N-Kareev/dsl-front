'use client';

import PageSubHeader from '@/src/components/AllSubHeaders/PageSubHeader/PageSubHeader';
import { useEffect, useState } from 'react';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Header } from '@/src/components/Header/Header';
import { Box } from '@mui/system';
import { Text } from './style';
import { ScriptsTable } from '@/src/components/ScriptsTable/ScriptsTable';
import { Data } from './interfaces';
import {
  ScriptTableRowInterface,
  data
} from '@/src/components/ScriptsTable/constants';
import { Pagination } from '@/src/components/Pagination/Pagination';

export default function Scripts(): JSX.Element {
  const [openBar, setOpenBar] = useState<boolean>(true);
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
    const startIndex = (page - 1) * 8;
    const endIndex = startIndex + 8;
    setDataPage(filteredData.slice(startIndex, endIndex));
  }, [filteredData, page]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <WrapperBox>
      <SideBar
        openBar={openBar}
        setOpenBar={setOpenBar}
      />
      <ContentWrapper>
        <Header
          openSearch={true}
          setOpenBar={setOpenBar}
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
