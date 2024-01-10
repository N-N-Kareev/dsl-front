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
  Box,
  Table,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import { headerTitles } from './constants';
import { Definitions } from '@/app/definitions/interfaces';
import { sanitizePath } from '@/src/helpers/basePrefix';

export const DefinitionsTable = ({
  dataPage
}: {
  dataPage: Definitions[];
}): JSX.Element => {
  return (
    <TableWrapperBox>
      <TableContainer>
        <Table sx={{ borderSpacing: '0' }}>
          <TableHead>
            <TableRowStyled>
              <TableCellLeft sx={{ width: '10%' }}>Name</TableCellLeft>
              {headerTitles.map((item, index) => (
                <TableCellStyled
                  key={index}
                  align='center'
                  sx={{ width: 'calc(90%/5)' }}
                >
                  {item}
                </TableCellStyled>
              ))}

              <TableCellRight sx={{ width: 'calc(90%/5)' }}>
                Modified by
              </TableCellRight>
            </TableRowStyled>
          </TableHead>
        </Table>
      </TableContainer>
      <TableContainer
        sx={{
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
          {/* <TableHead>
            <TableRowStyled>
              <TableCellLeft>Name</TableCellLeft>
              {headerTitles.map((item, index) => (
                <TableCellStyled
                  key={index}
                  align='center'
                >
                  {item}
                </TableCellStyled>
              ))}
              <TableCellRight>Modified by</TableCellRight>
            </TableRowStyled>
          </TableHead> */}
          <TableBody>
            {dataPage?.map((row, index) => (
              <TableRowStyled
                key={index}
                sx={{ height: '64px' }}
              >
                <TableCellStyled sx={{ width: '10%' }}>
                  <BlueLink
                    paddingLeft={'24px'}
                    href={sanitizePath('/404')}
                  >
                    {row.name}
                  </BlueLink>
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: 'calc(90%/5)' }}
                >
                  {row.type}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: 'calc(90%/5)' }}
                >
                  {row.language}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: 'calc(90%/5)' }}
                >
                  {row.createdDate}
                </TableCellStyled>
                <TableCellStyled
                  align='center'
                  sx={{ width: 'calc(90%/5)' }}
                >
                  {row.modifiedDate}
                </TableCellStyled>
                <TableCellStyled sx={{ width: 'calc(90%/5)' }}>
                  <Box sx={{ marginLeft: '30px' }}>{row.modifiedBy}</Box>
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </TableWrapperBox>
  );
};
