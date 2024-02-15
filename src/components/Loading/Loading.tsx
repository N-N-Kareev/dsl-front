import { CircularProgress, Stack } from '@mui/material';

export const Loading = (): JSX.Element => {
  return (
    <Stack
      direction={'row'}
      sx={{
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <span className='loader'></span>
    </Stack>
  );
};
