import { InfoIcon } from '@/public/icons/Info.icon';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import {
  TableCellStyled,
  TableRowStyled,
  TableStyled
} from '@/src/styles/muiStyledGlobal';
import { Stack, TableBody, TableContainer, TableHead } from '@mui/material';
import { CustomCheckbox } from '../../CustomChecbox/CustomCheckbox';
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
      <TableContainer sx={{ boxSizing: 'border-box' }}>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                align='left'
                sx={{
                  paddingLeft: '34px',
                  width: '25%'
                }}
              >
                Object
              </TableCellStyled>
              {titles.map((item, index) => (
                <TableCellStyled
                  align='right'
                  key={index}
                >
                  <Stack
                    direction={'row'}
                    sx={{
                      gap: '8px',
                      alignItems: 'center',
                      justifyContent: 'end'
                    }}
                  >
                    {item}
                    <InfoIcon />
                  </Stack>
                </TableCellStyled>
              ))}
            </TableRowStyled>
          </TableHead>
          <TableBody>
            {dataTable.map((item, index) => (
              <StorageAccessTableRow
                object={item.object}
                isImport={item.isImport}
                isExport={item.isExport}
                add={item.add}
                white={item.white}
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
  );
};
