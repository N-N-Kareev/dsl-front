import {
  BlueLink,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox
} from '@/src/styles/muiStyledGlobal';
import {
  Grid,
  Stack,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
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
        <TableStyled sx={{ borderSpacing: '0' }}>
          {/* <Grid sx={{ display: 'grid' }}></Grid> */}
          <TableHead>
            <TableRowStyled sx={{ height: '44px' }}>
              <TableCellLeft>Name</TableCellLeft>
              {headerTitles.map((item, index) => (
                <TableCellStyled
                  key={index}
                  align='center'
                >
                  {item}
                </TableCellStyled>
              ))}
              <TableCellRight>Group</TableCellRight>
            </TableRowStyled>
          </TableHead>
        </TableStyled>
      </TableContainer>
      <TableContainer
        sx={{
          // backgroundColor: 'yellow',
          height: 'calc(100vh - 387px)',
          overflow: 'auto',

          '&::-webkit-scrollbar': {
            width: '4px'
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent'
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#D9D9D9',
            borderRadius: '8px'
          },
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(0,0,0,.1) transparent'
        }}
      >
        <TableStyled>
          <TableBody
            sx={
              {
                // backgroundColor: 'red'
              }
            }
          >
            {dataPage?.map((row, index) => (
              <TableRowStyled
                key={index}
                sx={{ height: '64px' }}
              >
                <TableCellStyled>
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
                  Nikita Didenko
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
