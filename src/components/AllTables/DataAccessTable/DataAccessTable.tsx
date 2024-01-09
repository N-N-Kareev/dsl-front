import { InfoIcon } from '@/public/icons/Info.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { TableCellStyled, TableRowStyled } from '@/src/styles/muiStyledGlobal';
import {
  Box,
  Stack,
  Table,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import { dataBody } from './constants';
import { DataAccessTableRow } from './DataAccessTableRow';

export const DataAccessTable = (): JSX.Element => {
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        gap: '16px'
        // backgroundColor: 'blue'
      }}
    >
      <Stack
        direction={'row'}
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '40px'
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: '20px' }}>
          Data Access
        </TypographyMontserrat500>
      </Stack>
      <Stack sx={{ height: 'calc(100% - 40px - 16px)' }}>
        <Table>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                align='left'
                sx={{
                  paddingLeft: '34px',
                  width: '50%'
                }}
              >
                Object
              </TableCellStyled>
              <TableCellStyled
                align='right'
                sx={{ width: '25%' }}
              >
                <Stack
                  direction={'row'}
                  sx={{
                    gap: '8px',
                    alignItems: 'center',
                    justifyContent: 'end'
                  }}
                >
                  Read
                  <InfoIcon />
                </Stack>
              </TableCellStyled>
              <TableCellStyled
                align='right'
                sx={{ width: '25%' }}
              >
                <Stack
                  direction={'row'}
                  sx={{
                    gap: '8px',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  Write
                  <InfoIcon />
                </Stack>
              </TableCellStyled>
            </TableRowStyled>
          </TableHead>
        </Table>
        <TableContainer
          sx={{
            // height: '150px',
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
          <Table
            sx={{
              borderCollapse: 'separate',
              borderSpacing: '0 4px'
            }}
          >
            <TableBody>
              {dataBody.map((item, index) => (
                <DataAccessTableRow
                  object={item.object}
                  child={item.child}
                  padding={20}
                  key={index}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    </Stack>
  );
};
