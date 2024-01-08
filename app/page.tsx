'use client';

import { CustomSnackBar } from '@/src/components/CustomSnackBar/CustomSnackBar';
import { SignIn } from '@/src/components/SignIn/SignIn';
import { getCompanyRequest } from '@/src/requests/getCompanyRequest';
import { getCompany } from '@/src/store/actions/getCompany';
import { store } from '@/src/store/store';
import { Box } from '@mui/material';
import { useEffect, useState } from 'react';
import { useQuery } from 'react-query';

export default function Home() {
  useEffect(() => {
    store.dispatch(getCompany(true));
  }, []);

  // const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  // const { error } = useQuery(['dataCompany', true], () =>
  //   getCompanyRequest(true)
  // );

  // const handleCloseSnackBar = () => {
  //   setOpenSnackBar(false);
  // };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}
    >
      {/* {!!error && openSnackBar && (
        <CustomSnackBar
          title='Error while executing request of company'
          handleClose={handleCloseSnackBar}
        />
      )} */}
      <SignIn />
    </Box>
  );
}
