import { CircularProgress, Stack } from '@mui/material';

export const Loading = (): JSX.Element => {
  return (
    <Stack
      direction={'row'}
      sx={{
        width: '100vw',
        height: '100vh',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <CircularProgress />;
    </Stack>
  );
};
