import {
  CenterBox,
  PaginationStyled,
  theme
} from '@/src/styles/muiStyledGlobal';
import { ThemeProvider } from '@mui/system';
import { Props } from './interfaces';
import { Stack } from '@mui/material';

export const Pagination = ({
  totalElements,
  disableArrow,
  handleChange,
  page
}: Props): JSX.Element => {
  const pageCount = totalElements ? Math.ceil(totalElements / 10) : 0;

  if (pageCount <= 1) {
    return <></>;
  }

  return (
    <Stack
      sx={{
        height: '44px',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <ThemeProvider theme={theme}>
        <PaginationStyled
          count={pageCount}
          variant='outlined'
          shape='rounded'
          page={page}
          onChange={handleChange}
          hideNextButton={disableArrow}
          hidePrevButton={disableArrow}
        />
      </ThemeProvider>
    </Stack>
  );
};
