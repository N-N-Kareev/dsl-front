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
          <TableHead>
            <TableRowStyled sx={{ height: '44px' }}>
              <TableCellLeft sx={{ width: '20%' }}>Name</TableCellLeft>

              <TableCellStyled
                sx={{ width: '16%' }}
                align='center'
              >
                Created date
              </TableCellStyled>
              <TableCellStyled
                sx={{ width: '16%' }}
                align='center'
              >
                Modified date
              </TableCellStyled>
              <TableCellStyled
                sx={{ width: '16%' }}
                align='center'
              >
                Modified by
              </TableCellStyled>
              <TableCellStyled
                sx={{ width: '16%' }}
                align='center'
              >
                Type
              </TableCellStyled>
              <TableCellRight sx={{ width: '16%' }}>Group</TableCellRight>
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
                sx={{ height: '64px', width: '20%' }}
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
                  sx={{ height: '64px', width: '16%' }}
                >
                  {formatedDate(row.createdTimestamp)}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px', width: '16%' }}
                >
                  {formatedDate(row.lastModifiedTimestamp)}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px', width: '16%' }}
                >
                  {row.lastModifiedByName}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ height: '64px', width: '16%' }}
                >
                  {row.type}
                </TableCellStyled>
                <TableCellStyled sx={{ paddingLeft: '40px', width: '16%' }}>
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
