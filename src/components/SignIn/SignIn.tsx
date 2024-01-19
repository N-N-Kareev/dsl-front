'use client';

import { Box, Button, Link, TextField, Typography } from '@mui/material';

import { style } from './style';
import { useEffect, useState } from 'react';
import { getToken } from '@/src/requests/getToken';
import { sanitizePath } from '@/src/helpers/basePrefix';

export const SignIn = (): JSX.Element => {
  const [codeInUrl, setCodeInUrl] = useState<string | null>(null);

  const loginUrl = String(process.env.NEXT_PUBLIC_LOGIN_URL);

  // useEffect(() => {
  //   const urlParams = new URLSearchParams(window.location.href);
  //   const code = urlParams.get('code');
  //   setCodeInUrl(code);
  // }, []);

  // useEffect(() => {
  //   getToken(codeInUrl);
  // }, [codeInUrl]);

  return (
    <Box sx={style.signIn}>
      <Typography
        variant='h1'
        sx={style.h1}
      >
        Sign in to your account
      </Typography>
      <Box sx={style.inputsWrapper}>
        <Box sx={style.inputContainer}>
          <Typography sx={style.lable}>E-mail</Typography>
          <TextField
            placeholder='Enter e-mail'
            fullWidth={true}
            InputProps={style.input}
          />
        </Box>
        <Box sx={style.inputContainer}>
          <Typography sx={style.lable}>Password</Typography>
          <TextField
            placeholder='Enter password'
            fullWidth={true}
            InputProps={style.input}
          />
        </Box>
      </Box>
      <Box sx={style.wrapperForgotPassword}>
        <Link
          href={sanitizePath('/404')}
          sx={style.linkForgotPassword}
        >
          Forgot password?
        </Link>
      </Box>
      <Button
        sx={style.button}
        variant='contained'
        disableTouchRipple={true}
        onClick={() => {
          window.location.href = loginUrl;
        }}
      >
        Sign in
      </Button>
    </Box>
  );
};
