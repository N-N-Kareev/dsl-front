import { Grid } from '@mui/material';
import { Statistics } from '../VieWingDashboardFull/Statistics/Statistics';
import { Chart } from '../VieWingDashboardFull/Chart/Chart';
import { Timer } from '../VieWingDashboardFull/Timer/Timer';
import { Status } from '../VieWingDashboardFull/Status/Status';
import { FileList } from '../VieWingDashboardFull/FileList/FileList';

export const ViewingDashboard = (): JSX.Element => {
  return (
    <Grid
      sx={{
        display: 'grid',
        gridTemplateRows: '1fr 1fr',
        width: '100%',
        height: '100%',
        gap: '20px'
      }}
    >
      <Grid
        sx={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          width: '88%',
          height: '100%',
          gap: '24px'
        }}
      >
        <Statistics />
        <Chart />
      </Grid>
      <Grid
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          width: '85%',
          height: '100%',
          gap: '64px'
        }}
      >
        <Grid
          sx={{
            grid: 'grid',
            gridTemplateRows: '1fr 1fr',
            width: '100%',
            height: '47.5%',
            gap: '10px'
          }}
        >
          <Timer />
          <Status />
        </Grid>
        <FileList />
      </Grid>
    </Grid>
  );
};
