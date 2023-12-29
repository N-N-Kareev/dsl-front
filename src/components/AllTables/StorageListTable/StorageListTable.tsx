import {
  BlueLink,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox
} from '@/src/styles/muiStyledGlobal';
import { Stack, TableBody, TableContainer, TableHead } from '@mui/material';
import { headerTitles } from './constants';
import { ChartOutlinedIcon } from '@/public/icons/widgets/ChartOutlined.icon';
import { sanitizePath } from '@/src/helpers/basePrefix';
import { Storage } from '@/src/store/counter/storagesSlice';
import { formatedDate } from '@/src/helpers/formatedDate';

export const StorageListTable = ({
  dataPage
}: {
  dataPage: Storage[] | null;
}): JSX.Element => {
  return (
    <TableWrapperBox>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellLeft
                sx={{ height: '44px', paddingTop: '0', paddingBottom: '0' }}
              >
                Name
              </TableCellLeft>
              {headerTitles.map((item, index) => (
                <TableCellStyled
                  key={index}
                  align='center'
                  sx={{ height: '44px', paddingTop: '0', paddingBottom: '0' }}
                >
                  {item}
                </TableCellStyled>
              ))}
              <TableCellRight
                sx={{ height: '44px', paddingTop: '0', paddingBottom: '0' }}
              >
                Group
              </TableCellRight>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataPage?.map((row, index) => (
              <TableRowStyled key={index}>
                <TableCellStyled sx={{ height: '64px' }}>
                  <Stack
                    direction={'row'}
                    sx={{
                      alignItems: 'center',
                      gap: '6px',
                      marginLeft: '30px'
                    }}
                  >
                    <ChartOutlinedIcon />
                    <BlueLink href={sanitizePath('/viewing_dashboard_page/1')}>
                      {row.name}
                    </BlueLink>
                  </Stack>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px' }}
                >
                  {formatedDate(row.createdTimestamp)}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px' }}
                >
                  {formatedDate(row.lastModifiedTimestamp)}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px' }}
                >
                  {row.lastModifiedByName}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px' }}
                >
                  {row.type}
                </TableCellStyled>
                <TableCellStyled sx={{ paddingLeft: '40px' }}>
                  Deals
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
