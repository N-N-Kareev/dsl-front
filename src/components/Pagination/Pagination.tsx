import {
  CenterBox,
  PaginationStyled,
  theme
} from '@/src/styles/muiStyledGlobal';
import { ThemeProvider } from '@mui/system';
import { Props } from './interfaces';

export const Pagination = ({
  totalElements,
  // filteredData,
  disableArrow,
  // pagesCount,
  handleChange
}: Props): JSX.Element => {
  const pageCount = totalElements ? Math.ceil(totalElements / 10) : 0;

  return (
    <CenterBox sx={{ height: '5vh' }}>
      <ThemeProvider theme={theme}>
        <PaginationStyled
          count={pageCount}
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
