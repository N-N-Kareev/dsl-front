import { Box, Button, Link, TextField, Typography } from "@mui/material";

import { style } from "./style";

export const SignIn = (): JSX.Element => {
  return (
    <Box sx={style.signIn}>
      <Typography
        variant="h1"
        sx={style.h1}
      >
        Sign in to your account
      </Typography>
      <Box sx={style.inputsWrapper}>
        <Box sx={style.inputContainer}>
          <Typography sx={style.lable}>
            E-mail
          </Typography>
          <TextField
            placeholder='Enter e-mail'
            fullWidth={true}
            InputProps={style.input}
          />
        </Box>
        <Box sx={style.inputContainer}>
          <Typography sx={style.lable}>
            Password
          </Typography>
          <TextField
            placeholder='Enter password'
            fullWidth={true}
            InputProps={style.input}
          />
        </Box>
      </Box>
      <Box sx={style.wrapperForgotPassword}>
        <Link
          href='/'
          sx={style.linkForgotPassword}
        >
          Forgot password?
        </Link>
      </Box>
      <Button
        sx={style.button}
        variant="contained"
        disableTouchRipple={true}
      >
        Sign in
      </Button>
    </Box>
  );
}