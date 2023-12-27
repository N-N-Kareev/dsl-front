import {
  CenterBox,
  PaginationStyled,
  theme
} from '@/src/styles/muiStyledGlobal';
import { ThemeProvider } from '@mui/system';
import { Props } from './interfaces';
import { useEffect } from 'react';

export const Pagination = ({
  filteredData,
  disableArrow,
  pagesCount,
  handleChange
}: Props): JSX.Element => {
  return (
    <CenterBox sx={{ height: '5vh' }}>
      <ThemeProvider theme={theme}>
        <PaginationStyled
          count={
            filteredData?.length
              ? Math.ceil(filteredData.length / 10)
              : pagesCount
          }
          variant='outlined'
          shape='rounded'
          onChange={handleChange}
          hideNextButton={disableArrow}
          hidePrevButton={disableArrow}
        />
      </ThemeProvider>
    </CenterBox>
  );
};
