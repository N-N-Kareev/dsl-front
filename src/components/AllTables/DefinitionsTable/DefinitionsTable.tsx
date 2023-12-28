import {
  BlueLink,
  TableCellLeft,
  TableCellRight,
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TableWrapperBox
} from '@/src/styles/muiStyledGlobal';
import { Box, TableBody, TableContainer, TableHead } from '@mui/material';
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
        <TableStyled>
          <TableHead>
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
          </TableHead>
          <TableBody>
            {dataPage?.map((row, index) => (
              <TableRowStyled key={index}>
                <TableCellStyled>
                  <BlueLink
                    paddingLeft={'24px'}
                    href={sanitizePath('/404')}
                  >
                    {row.name}
                  </BlueLink>
                </TableCellStyled>
                <TableCellStyled align='center'>{row.type}</TableCellStyled>
                <TableCellStyled align='center'>{row.language}</TableCellStyled>
                <TableCellStyled align='center'>
                  {row.createdDate}
                </TableCellStyled>
                <TableCellStyled align='center'>
                  {row.modifiedDate}
                </TableCellStyled>
                <TableCellStyled>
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
////
