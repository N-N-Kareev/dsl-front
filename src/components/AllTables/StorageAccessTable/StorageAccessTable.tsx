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
      <TableContainer>
        <TableStyled>
          <TableHead>
            <TableRowStyled>
              <TableCellStyled
                align='left'
                sx={{
                  paddingLeft: '34px'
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
              <TableRowStyled key={index}>
                <TableCellStyled sx={{ paddingLeft: '37px' }}>
                  {item.object}
                </TableCellStyled>
                <TableCellStyled
                  align='right'
                  sx={{ paddingRight: '50px' }}
                >
                  <CustomCheckbox />
                </TableCellStyled>
                <TableCellStyled
                  align='right'
                  sx={{ paddingRight: '50px' }}
                >
                  <CustomCheckbox />
                </TableCellStyled>
                <TableCellStyled
                  align='right'
                  sx={{ paddingRight: '45px' }}
                >
                  <CustomCheckbox />
                </TableCellStyled>
                <TableCellStyled
                  align='right'
                  sx={{ paddingRight: '45px' }}
                >
                  <CustomCheckbox />
                </TableCellStyled>
                <TableCellStyled
                  align='right'
                  sx={{ paddingRight: '45px' }}
                >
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
