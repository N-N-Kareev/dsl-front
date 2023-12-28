// import { dashboardsFakeData } from '@/app/dashboards/constants';
import { DashboardRowInterface } from '@/app/dashboards/interfaces';
import { Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import { Pagination } from '../../Pagination/Pagination';
import { ModalDashboardTable } from './ModalDashboardTable';
import { TypographyMontserrat600 } from '@/src/styles/muiStyledGlobal';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { Loading } from '../../Loading/Loading';
import { useQuery } from 'react-query';
import { getDashboardsRequest } from '@/src/requests/getDashboardsRequest';
import { store } from '@/src/store/store';
import { getDashboards } from '@/src/store/actions/getDashboards';
import { Dashboard, DashboardsData } from '@/src/store/counter/dashboardsSlice';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { CustomSnackBar } from '../../CustomSnackBar/CustomSnackBar';

export const ModalDashboard = ({
  handleCloseModal
}: {
  handleCloseModal: () => void;
}) => {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<string>('Deals');
  const [dataPage, setDataPage] = useState<Dashboard[] | null>(null);
  const [filteredData, setFilteredData] = useState<any[] | []>([]);

  const [department, setDepartment] = useState<string>('');

  useEffect(() => {
    const departmentId = sessionStorage.getItem('departmentId');
    if (departmentId) {
      setDepartment(departmentId);
    }
  }, []);

  useEffect(() => {
    store.dispatch(getDashboards(1));
  }, []);

  const dashboards: DashboardsData = useSelector(
    (state: State) => state.dashboards
  );

  useEffect(() => {
    setFilteredData(dashboards.content);
  }, [dashboards.content]);

  useEffect(() => {
    setDataPage(dashboards.content);
  }, [filteredData]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);

    store.dispatch(getDashboards(value));
    setFilteredData(dashboards.content);
  };

  const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  const { error } = useQuery(['dataDashboards', page], () =>
    getDashboardsRequest(page)
  );

  const handleCloseSnackBar = () => {
    setOpenSnackBar(false);
  };

  if (!department) {
    return <Loading />;
  }

  return (
    <Stack>
      {!!error && openSnackBar && (
        <CustomSnackBar
          title='Error while executing request of dashboards'
          handleClose={handleCloseSnackBar}
        />
      )}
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
            totalElements={dashboards.totalElements}
            // filteredData={filteredData}
            handleChange={handleChange}
          />
        )}
      </Stack>
    </Stack>
  );
};
