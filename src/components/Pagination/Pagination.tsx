import {
  CenterBox,
  PaginationStyled,
  theme,
} from '@/src/styles/muiStyledGlobal';
import { ThemeProvider } from '@mui/system';
import { Props } from './interfaces';

export const Pagination = ({
  filteredData,
  handleChange,
}: Props): JSX.Element => {
  return (
    <CenterBox>
      <ThemeProvider theme={theme}>
        <PaginationStyled
          count={Math.ceil(filteredData.length / 10)}
          variant="outlined"
          shape="rounded"
          onChange={handleChange}
        />
      </ThemeProvider>
    </CenterBox>
  );
};
