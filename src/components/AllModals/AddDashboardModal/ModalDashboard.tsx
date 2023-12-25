import { dashboardsFakeData } from '@/app/dashboards/constants';
import { DashboardRowInterface } from '@/app/dashboards/interfaces';
import { Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import { Pagination } from '../../Pagination/Pagination';
import { ModalDashboardTable } from './ModalDashboardTable';
import {
  TypographyMontserrat500,
  TypographyMontserrat600
} from '@/src/styles/muiStyledGlobal';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { CrossIcon } from '@/public/icons/Cross.icon';

export const ModalDashboard = ({
  handleCloseModal
}: {
  handleCloseModal: () => void;
}) => {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<string>('Deals');
  const [dataPage, setDataPage] = useState<DashboardRowInterface[] | null>(
    null
  );
  const [filteredData, setFilteredData] = useState<any[] | []>([]);

  useEffect(() => {
    setFilteredData(dashboardsFakeData.filter((item) => item.group === filter));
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
    <Stack>
      <Stack
        flexDirection={'row'}
        sx={{
          width: '100%',
          justifyContent: 'space-between',
          marginBottom: '25px'
        }}
      >
        <TypographyMontserrat600 fontSize={'16px'}>
          {'Select a new dashboard'}
        </TypographyMontserrat600>
        <SimpleMUIButton
          isicon
          verysmall
          onClick={() => {
            handleCloseModal();
          }}
        >
          <CrossIcon />
        </SimpleMUIButton>
      </Stack>
      <Stack
        flexDirection={'column'}
        sx={{ width: 'calc(100vw - 340px)' }}
      >
        {dataPage && <ModalDashboardTable dataPage={dataPage} />}
        {dataPage && (
          <Pagination
            filteredData={filteredData}
            handleChange={handleChange}
          />
        )}
      </Stack>
    </Stack>
  );
};
