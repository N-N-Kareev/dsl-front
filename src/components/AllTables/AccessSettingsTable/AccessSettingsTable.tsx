import {
  Stack,
  Table,
  TableBody,
  TableContainer,
  TableHead
} from '@mui/material';
import {
  TableCellStyled,
  TableRowStyled,
  TableStyled,
  TypographyMontserrat500
} from '@/src/styles/muiStyledGlobal';
import { InfoIcon } from '@/public/icons/Info.icon';
import { dataTable, titles } from './__mocks__';
import { AccessSettingsTableRow } from './AccessSettingsTableRow';

export const AccessSettingsTable = (): JSX.Element => {
  return (
    <Stack
      direction={'column'}
      sx={{
        width: '100%',
        gap: '16px'
      }}
    >
      <Stack
        flexDirection={'column'}
        sx={{ minHeight: 'calc(100% - 40px - 30px)' }}
      >
        <Table>
          <TableHead>
            <TableRowStyled sx={{ height: '44px' }}>
              <TableCellStyled
                sx={{
                  paddingLeft: '34px',
                  width: '30%'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: '16px', color: 'white' }}
                >
                  Object
                </TypographyMontserrat500>
              </TableCellStyled>
              {titles.map((item, index) => (
                <TableCellStyled
                  sx={{
                    width: '14%'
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
                    <TypographyMontserrat500
                      sx={{ fontSize: '16px', color: 'white' }}
                    >
                      {item}
                    </TypographyMontserrat500>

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
                <AccessSettingsTableRow
                  object={item.object}
                  isRead={item.isRead}
                  isWrite={item.isWrite}
                  isCreate={item.isCreate}
                  isFull={item.isFull}
                  chidlren={item.children}
                  padding={0}
                  key={index}
                  nameKey={index}
                />
              ))}
            </TableBody>
          </TableStyled>
        </TableContainer>
      </Stack>
    </Stack>
  );
};
