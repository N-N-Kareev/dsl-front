import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import {
  TableCellStyled,
  TableRowStyled,
  TableStyled
} from '@/src/styles/muiStyledGlobal';
import {
  Box,
  Stack,
  Table,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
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
      <Stack
        flexDirection={'column'}
        sx={{ height: 'calc(100% - 40px - 16px)' }}
      >
        <Table>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                align='left'
                sx={{
                  paddingLeft: '37px',
                  width: '60%'
                }}
              >
                Object
              </TableCellStyled>
              <TableCellStyled
                align='center'
                sx={{ width: '40%' }}
              >
                Create
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
        </Table>
        <TableContainer
          sx={{
            // height: 'calc(100% - 200px)',
            overflowY: 'auto',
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
            <TableBody>
              {dataTable.map((item, index) => (
                <TableRowStyled key={index}>
                  <TableCellStyled
                    sx={{ paddingLeft: '37px', width: '60%', height: '64px' }}
                  >
                    {item.object}
                  </TableCellStyled>
                  <TableCellStyled
                    align='center'
                    sx={{ width: '40%', height: '64px' }}
                  >
                    <CustomCheckbox />
                  </TableCellStyled>
                </TableRowStyled>
              ))}
            </TableBody>
          </TableStyled>
        </TableContainer>
      </Stack>
    </Stack>
  );
};
