import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import {
  TableCellStyled,
  TableRowStyled,
  TableStyled
} from '@/src/styles/muiStyledGlobal';
import { Stack, TableBody, TableContainer, TableHead } from '@mui/material';
import { dataTable } from './constants';
import { CustomCheckbox } from '../../CustomChecbox/CustomCheckbox';

export const ComponentAccessTable = (): JSX.Element => {
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        gap: '16px'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          width: '100%',
          justifyContent: 'start',
          alignItems: 'center',
          height: '40px'
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '20px' }}>
          Components Access
        </TypographyMontserrat500>
      </Stack>
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                align='left'
                sx={{
                  paddingLeft: '37px'
                }}
              >
                Object
              </TableCellStyled>
              <TableCellStyled align='center'>Create</TableCellStyled>
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataTable.map((item, index) => (
              <TableRowStyled key={index}>
                <TableCellStyled sx={{ paddingLeft: '37px' }}>
                  {item.object}
                </TableCellStyled>
                <TableCellStyled align='center'>
                  <CustomCheckbox />
                </TableCellStyled>
              </TableRowStyled>
            ))}
          </TableBody>
        </TableStyled>
      </TableContainer>
    </Stack>
  );
};
