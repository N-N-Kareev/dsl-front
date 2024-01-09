import { InfoIcon } from '@/public/icons/Info.icon';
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
import { dataTable, titles } from './constants';
import { StorageAccessTableRow } from './StorageAccessTableRow';

export const StorageAccessTable = (): JSX.Element => {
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
          Storage Access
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
                // align='left'
                sx={{
                  paddingLeft: '34px',
                  width: '30%'
                }}
              >
                Object
              </TableCellStyled>
              {titles.map((item, index) => (
                <TableCellStyled
                  // align='right'
                  sx={{
                    width: '14%'
                    // backgroundColor: 'red'
                  }}
                  key={index}
                >
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      gap: '8px',
                      justifyContent: 'center'
                    }}
                  >
                    {item}
                    <InfoIcon />
                  </Stack>
                </TableCellStyled>
              ))}
            </TableRowStyled>
          </TableHead>
        </Table>
        <TableContainer
          sx={{
            boxSizing: 'border-box',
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
                <StorageAccessTableRow
                  object={item.object}
                  isImport={item.isImport}
                  isExport={item.isExport}
                  add={item.add}
                  write={item.write}
                  read={item.read}
                  chidlren={item.children}
                  padding={0}
                  key={index}
                />
              ))}
            </TableBody>
          </TableStyled>
        </TableContainer>
      </Stack>
    </Stack>
  );
};
